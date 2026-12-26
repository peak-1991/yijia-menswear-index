/**
 * 衣价志 · Quarterly price crawler on Cloudflare Workers + D1.
 *
 *   Scheduled (cron: 02:00 UTC daily on days 1–10 of Jan / Apr / Jul / Oct)
 *     → each firing crawls the next batch of catalog keywords, stores raw
 *       samples in D1 and rebuilds the quarter snapshot in `snapshots`.
 *       Once the quarter's cursor reaches the end, later firings are no-ops.
 *   HTTP API
 *     GET  /health
 *     GET  /api/snapshots/latest           latest quarter snapshot (same shape as the bundled JSON)
 *     GET  /api/runs?limit=10              recent crawl runs
 *     GET  /api/samples?product=<id>&limit=20   latest raw samples for a product
 *     POST /api/crawl  { batch?, offset? } manual trigger (Bearer CRAWL_TOKEN when configured)
 *
 * Free-plan budget: 50 subrequests and 10 ms CPU per invocation. Each keyword
 * costs 2 fetches, so CRAWL_BATCH defaults to 12 (24 fetches, 48 even if every
 * fetch retries once) and the 10 daily firings per quarter cover all 96
 * keywords with room to spare. On a paid plan set CRAWL_BATCH=96 and the cron
 * to `0 2 1 1,4,7,10 *` to refresh everything in one run.
 */
import type { TierId } from "../src/data/types";
import {
  CRAWL_TARGETS,
  DEFAULT_CITY_CODE,
  DEFAULT_LIMIT,
  PLATFORM,
  PLATFORM_NAME,
  aggregateProduct,
  crawlProduct,
  mapPool,
  quarterFromDate,
  quarterLabel,
  type ProductSnapshot,
  type SnapshotPayload,
} from "./crawl-core";

/* ───────── Minimal structural D1 types (no extra dependency needed) ───────── */

export interface D1Result<T = Record<string, unknown>> {
  results?: T[];
  success: boolean;
  meta?: Record<string, unknown>;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = Record<string, unknown>>(
    statements: D1PreparedStatement[],
  ): Promise<D1Result<T>[]>;
}

export interface Env {
  DB: D1Database;
  /** Suning city code used for stock/price checks (default 025). */
  SUNING_CITY?: string;
  /** Listings priced per keyword (default 20). */
  SUNING_LIMIT?: string;
  /** Keywords per invocation (default 12 to fit the free-plan budget; 96 on a paid plan). */
  CRAWL_BATCH?: string;
  /** Parallel keyword fetches (default 3). */
  CRAWL_CONCURRENCY?: string;
  /** Optional bearer token for POST /api/crawl. */
  CRAWL_TOKEN?: string;
}

interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

interface ScheduledControllerLike {
  cron: string;
  scheduledTime: number;
}

/* ───────────────────────── Helpers ───────────────────────── */

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=60",
      ...CORS_HEADERS,
    },
  });
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function envInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : fallback;
}

/* ───────────────────────── Crawl orchestration ───────────────────────── */

export interface CrawlRunSummary {
  runId: string;
  quarter: string;
  offset: number;
  batch: number;
  keywordsDone: number;
  failed: string[];
  samples: number;
  matched: number;
  snapshotId: string;
  durationMs: number;
  /** True when the scheduled cursor already finished this quarter. */
  skipped?: boolean;
}

export async function runCrawl(
  env: Env,
  options: { batch?: number; offset?: number } = {},
): Promise<CrawlRunSummary> {
  const startedMs = Date.now();
  const now = new Date(startedMs);
  const label = quarterLabel(now);
  const quarter = quarterFromDate(now);
  const total = CRAWL_TARGETS.length;
  const requestedBatch = clampInt(
    options.batch ?? envInt(env.CRAWL_BATCH, 12),
    1,
    total,
  );
  const cityCode = env.SUNING_CITY ?? DEFAULT_CITY_CODE;
  const limit = envInt(env.SUNING_LIMIT, DEFAULT_LIMIT);
  const concurrency = clampInt(envInt(env.CRAWL_CONCURRENCY, 3), 1, 8);

  const cursorRow = await env.DB.prepare(
    "SELECT value FROM crawl_state WHERE key = ?",
  )
    .bind(`cursor:${label}`)
    .first<{ value: string }>();
  const cursor = Math.min(Number(cursorRow?.value) || 0, total);
  const manualOffset = options.offset !== undefined;

  // The scheduled cursor walks forward through the catalog once per quarter;
  // extra firings after the last keyword are cheap no-ops.
  if (!manualOffset && cursor >= total) {
    return {
      runId: "",
      quarter: label,
      offset: total,
      batch: 0,
      keywordsDone: 0,
      failed: [],
      samples: 0,
      matched: 0,
      snapshotId: "",
      durationMs: Date.now() - startedMs,
      skipped: true,
    };
  }

  const offset = clampInt(manualOffset ? options.offset! : cursor, 0, total - 1);
  const targets = manualOffset
    ? Array.from(
        { length: requestedBatch },
        (_, index) => CRAWL_TARGETS[(offset + index) % total],
      )
    : CRAWL_TARGETS.slice(offset, offset + requestedBatch);
  const batch = targets.length;

  const startedAt = now.toISOString();
  const runId = `${label}-${startedAt.replace(/[-:.TZ]/g, "").slice(0, 14)}-${Math.random().toString(36).slice(2, 6)}`;

  await env.DB.prepare(
    "INSERT INTO crawl_runs (id, quarter, started_at, status, keywords_total) VALUES (?, ?, ?, 'running', ?)",
  )
    .bind(runId, label, startedAt, batch)
    .run();

  try {
    const results = await mapPool(targets, concurrency, (target) =>
      crawlProduct(target.productId, target.keyword, {
        cityCode,
        limit,
        crawledAt: startedAt,
      }),
    );

    const insertSql =
      "INSERT INTO price_samples (run_id, product_id, platform, sku, title, brand_id, tier, price, list_price, url, crawled_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    const statements: D1PreparedStatement[] = [];
    for (const result of results) {
      for (const sample of result.samples) {
        statements.push(
          env.DB.prepare(insertSql).bind(
            runId,
            sample.productId,
            sample.platform,
            sample.sku,
            sample.title,
            sample.brandId,
            sample.tier,
            sample.price,
            sample.listPrice,
            sample.url,
            sample.crawledAt,
          ),
        );
      }
    }
    for (let i = 0; i < statements.length; i += 40) {
      await env.DB.batch(statements.slice(i, i + 40));
    }

    const failed = results
      .filter((result) => result.snapshot.error)
      .map((result) => result.snapshot.productId);
    const keywordsDone = results.length - failed.length;
    const samples = results.reduce((sum, r) => sum + r.samples.length, 0);
    const matched = results.reduce((sum, r) => sum + r.snapshot.matched, 0);
    const finishedAt = new Date().toISOString();

    await env.DB.prepare(
      "UPDATE crawl_runs SET finished_at = ?, status = ?, keywords_done = ?, samples = ?, matched = ?, error = ? WHERE id = ?",
    )
      .bind(
        finishedAt,
        failed.length === batch ? "failed" : "done",
        keywordsDone,
        samples,
        matched,
        failed.length ? `failed: ${failed.join(",")}` : null,
        runId,
      )
      .run();

    // Only the scheduled cursor advances the quarter walk; explicit manual
    // offsets (backfills, spot checks) leave it untouched.
    if (!manualOffset) {
      await env.DB.prepare(
        "INSERT INTO crawl_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
      )
        .bind(`cursor:${label}`, String(Math.min(offset + batch, total)))
        .run();
    }

    const snapshot = await buildQuarterSnapshot(
      env,
      label,
      quarter,
      runId,
      finishedAt,
      cityCode,
    );
    await env.DB.prepare(
      "INSERT OR REPLACE INTO snapshots (id, run_id, quarter, created_at, payload) VALUES (?, ?, ?, ?, ?)",
    )
      .bind(snapshot.id, runId, label, finishedAt, JSON.stringify(snapshot))
      .run();

    return {
      runId,
      quarter: label,
      offset,
      batch,
      keywordsDone,
      failed,
      samples,
      matched,
      snapshotId: snapshot.id,
      durationMs: Date.now() - startedMs,
    };
  } catch (error) {
    await env.DB.prepare(
      "UPDATE crawl_runs SET finished_at = ?, status = 'failed', error = ? WHERE id = ?",
    )
      .bind(
        new Date().toISOString(),
        error instanceof Error ? error.message : String(error),
        runId,
      )
      .run();
    throw error;
  }
}

interface SnapshotRow {
  productId: string;
  tier: string | null;
  brandId: string | null;
  price: number;
}

/**
 * Rebuild the quarter snapshot from all deduplicated samples collected in
 * the current quarter (so rotating batches accumulate into one snapshot).
 */
async function buildQuarterSnapshot(
  env: Env,
  label: string,
  quarter: SnapshotPayload["quarter"],
  runId: string,
  createdAt: string,
  cityCode: string,
): Promise<SnapshotPayload> {
  const { results } = await env.DB.prepare(
    `SELECT s.product_id AS productId, s.tier AS tier, s.brand_id AS brandId, s.price AS price
       FROM price_samples s
      WHERE s.id IN (
        SELECT MAX(s2.id)
          FROM price_samples s2
          JOIN crawl_runs r2 ON r2.id = s2.run_id
         WHERE r2.quarter = ?
         GROUP BY s2.product_id, s2.sku
      )`,
  )
    .bind(label)
    .all<SnapshotRow>();

  const rows = results ?? [];
  const byProduct = new Map<string, SnapshotRow[]>();
  for (const row of rows) {
    const list = byProduct.get(row.productId) ?? [];
    list.push(row);
    byProduct.set(row.productId, list);
  }

  const products: Record<string, ProductSnapshot> = {};
  let samples = 0;
  let matchedSamples = 0;
  let keywordsDone = 0;
  for (const target of CRAWL_TARGETS) {
    const list = byProduct.get(target.productId) ?? [];
    if (!list.length) {
      products[target.productId] = {
        productId: target.productId,
        keyword: target.keyword,
        samples: 0,
        matched: 0,
        overall: null,
        byTier: {},
      };
      continue;
    }
    const snapshot = aggregateProduct(
      target.productId,
      target.keyword,
      list.map((row) => ({
        price: Number(row.price),
        tier: (row.tier as TierId | null) ?? null,
      })),
    );
    products[target.productId] = snapshot;
    samples += snapshot.samples;
    matchedSamples += snapshot.matched;
    keywordsDone += 1;
  }

  return {
    id: `${label}-${runId}`,
    quarter,
    label,
    crawledAt: createdAt,
    platform: PLATFORM,
    platformName: PLATFORM_NAME,
    cityCode,
    keywords: CRAWL_TARGETS.length,
    keywordsDone,
    samples,
    matchedSamples,
    products,
  };
}

/* ───────────────────────── HTTP API ───────────────────────── */

async function handleFetch(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const { pathname } = url;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === "GET" && pathname === "/health") {
    return jsonResponse({ ok: true, service: "yijia-crawler", time: new Date().toISOString() });
  }

  if (request.method === "GET" && pathname === "/api/snapshots/latest") {
    const row = await env.DB.prepare(
      "SELECT payload FROM snapshots ORDER BY created_at DESC LIMIT 1",
    ).first<{ payload: string }>();
    if (!row) return jsonResponse({ error: "no snapshots yet" }, 404);
    return new Response(row.payload, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        ...CORS_HEADERS,
      },
    });
  }

  if (request.method === "GET" && pathname === "/api/runs") {
    const limit = clampInt(Number(url.searchParams.get("limit") ?? 10), 1, 50);
    const { results } = await env.DB.prepare(
      "SELECT id, quarter, started_at AS startedAt, finished_at AS finishedAt, status, keywords_total AS keywordsTotal, keywords_done AS keywordsDone, samples, matched, error FROM crawl_runs ORDER BY started_at DESC LIMIT ?",
    )
      .bind(limit)
      .all();
    return jsonResponse({ runs: results ?? [] });
  }

  if (request.method === "GET" && pathname === "/api/samples") {
    const product = url.searchParams.get("product");
    if (!product) return jsonResponse({ error: "missing product" }, 400);
    const limit = clampInt(Number(url.searchParams.get("limit") ?? 20), 1, 100);
    const { results } = await env.DB.prepare(
      "SELECT product_id AS productId, platform, sku, title, brand_id AS brandId, tier, price, list_price AS listPrice, url, crawled_at AS crawledAt FROM price_samples WHERE product_id = ? ORDER BY id DESC LIMIT ?",
    )
      .bind(product, limit)
      .all();
    return jsonResponse({ product, samples: results ?? [] });
  }

  if (request.method === "POST" && pathname === "/api/crawl") {
    if (env.CRAWL_TOKEN) {
      const auth = request.headers.get("Authorization") ?? "";
      if (auth !== `Bearer ${env.CRAWL_TOKEN}`) {
        return jsonResponse({ error: "unauthorized" }, 401);
      }
    }
    let body: { batch?: number; offset?: number } = {};
    try {
      body = (await request.json()) as { batch?: number; offset?: number };
    } catch {
      // empty body → defaults
    }
    const summary = await runCrawl(env, {
      batch: body.batch ?? envInt(env.CRAWL_BATCH, 12),
      offset: body.offset,
    });
    return jsonResponse(summary);
  }

  return jsonResponse({ error: "not found" }, 404);
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return await handleFetch(request, env);
    } catch (error) {
      return jsonResponse(
        { error: error instanceof Error ? error.message : String(error) },
        500,
      );
    }
  },

  async scheduled(
    controller: ScheduledControllerLike,
    env: Env,
    ctx: ExecutionContextLike,
  ): Promise<void> {
    console.log(`[crawler] cron ${controller.cron} fired at ${new Date(controller.scheduledTime).toISOString()}`);
    ctx.waitUntil(
      runCrawl(env, {}).catch((error) => {
        console.error("[crawler] scheduled crawl failed", error);
      }),
    );
  },
};

export default worker;

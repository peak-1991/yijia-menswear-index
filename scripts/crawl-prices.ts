/**
 * Quarterly price crawl (local CLI).
 *
 *   npm run crawl                 # crawl all catalog keywords → src/data/snapshots/<YYYY-Qn>.json
 *   npm run crawl -- --limit 12 --concurrency 4
 *
 * The same crawl core (`worker/crawl-core.ts`) powers the Cloudflare Worker
 * cron job, which writes samples into D1 instead of a bundled JSON file.
 */
import fs from "node:fs";
import path from "node:path";
import {
  CRAWL_TARGETS,
  DEFAULT_CITY_CODE,
  DEFAULT_LIMIT,
  PLATFORM,
  PLATFORM_NAME,
  crawlProduct,
  mapPool,
  quarterFromDate,
  quarterLabel,
  type PriceSample,
  type ProductSnapshot,
  type SnapshotPayload,
} from "../worker/crawl-core";

interface CliOptions {
  out: string | null;
  limit: number;
  city: string;
  concurrency: number;
  only: string[] | null;
  label: string;
}

function parseArgs(argv: string[]): CliOptions {
  const get = (flag: string): string | undefined => {
    const index = argv.indexOf(flag);
    return index >= 0 ? argv[index + 1] : undefined;
  };
  const now = new Date();
  const label = get("--label") ?? quarterLabel(now);
  return {
    out: get("--out") ?? null,
    limit: Number(get("--limit") ?? DEFAULT_LIMIT),
    city: get("--city") ?? DEFAULT_CITY_CODE,
    concurrency: Number(get("--concurrency") ?? 4),
    only: get("--only") ? get("--only")!.split(",").map((s) => s.trim()).filter(Boolean) : null,
    label,
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const now = new Date();
  const crawledAt = now.toISOString();
  const quarter = quarterFromDate(now);
  const targets = options.only
    ? CRAWL_TARGETS.filter((target) => options.only!.includes(target.productId))
    : CRAWL_TARGETS;

  console.log(
    `[crawl] ${options.label} · ${targets.length} keywords · limit ${options.limit} · city ${options.city} · concurrency ${options.concurrency}`,
  );

  const startedAt = Date.now();
  let finished = 0;
  const results = await mapPool(targets, options.concurrency, async (target) => {
    const result = await crawlProduct(target.productId, target.keyword, {
      cityCode: options.city,
      limit: options.limit,
      crawledAt,
    });
    finished += 1;
    const { snapshot } = result;
    const status = snapshot.error ? `ERR ${snapshot.error}` : `${snapshot.samples} 样本 / ${snapshot.matched} 命中品牌`;
    console.log(
      `[crawl] ${String(finished).padStart(2, "0")}/${targets.length} ${target.productId.padEnd(18)} ${target.keyword.padEnd(10)} ${status}`,
    );
    return result;
  });

  const products: Record<string, ProductSnapshot> = {};
  const allSamples: PriceSample[] = [];
  for (const result of results) {
    products[result.snapshot.productId] = result.snapshot;
    allSamples.push(...result.samples);
  }

  const payload: SnapshotPayload = {
    id: `${options.label}-suning`,
    quarter,
    label: options.label,
    crawledAt,
    platform: PLATFORM,
    platformName: PLATFORM_NAME,
    cityCode: options.city,
    keywords: targets.length,
    keywordsDone: Object.values(products).filter((p) => !p.error).length,
    samples: allSamples.length,
    matchedSamples: allSamples.filter((sample) => sample.tier).length,
    products,
  };

  const outPath = path.resolve(
    options.out ?? path.join("src", "data", "snapshots", `${options.label}.json`),
  );
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 1)}\n`, "utf8");

  const errors = Object.values(products).filter((p) => p.error);
  const seconds = ((Date.now() - startedAt) / 1000).toFixed(0);
  console.log(
    `[crawl] done in ${seconds}s · ${payload.keywordsDone}/${payload.keywords} keywords ok · ${payload.samples} samples · ${payload.matchedSamples} brand-matched → ${path.relative(process.cwd(), outPath)}`,
  );
  if (errors.length) {
    console.log(`[crawl] ${errors.length} keyword(s) failed: ${errors.map((p) => p.productId).join(", ")}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

/**
 * Shared crawl core — pure TypeScript on top of the standard `fetch` API.
 * Used by both the Cloudflare Worker (`worker/index.ts`, scheduled handler)
 * and the local CLI (`scripts/crawl-prices.ts`, writes a bundled snapshot).
 *
 * Data source: Suning (苏宁易购) public search pages.
 *   1. GET https://search.suning.com/<keyword>/            → listing HTML
 *   2. GET https://ds.suning.com/ds/generalForTile/...     → JSONP price batch
 * Listings are matched against the reference brand library to tag a tier.
 */
import { BRANDS } from "../src/data/brands";
import { PRODUCTS } from "../src/data/catalog";
import type { Brand, QuarterId, TierId } from "../src/data/types";
import { SEARCH_KEYWORDS } from "./keywords";

export const PLATFORM = "suning";
export const PLATFORM_NAME = "苏宁易购";
export const DEFAULT_CITY_CODE = "025";
export const DEFAULT_LIMIT = 20;

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

/** Titles that are clearly not first-hand retail offers. */
const EXCLUDE_TITLE = /二手|出租|租赁|维修|回收|配件专拍|定金|模型|玩具/;

export interface CrawlOptions {
  cityCode?: string;
  limit?: number;
  crawledAt?: string;
  fetchImpl?: typeof fetch;
}

export interface CrawlListing {
  sku: string;
  bizCode: string;
  title: string;
  url: string;
}

export interface CrawlPrice {
  /** 到手价 (after coupons) when available, otherwise 易购价. */
  price: number;
  /** 易购价 before coupons. */
  listPrice: number;
  inStock: boolean;
}

export interface PriceSample {
  productId: string;
  platform: string;
  sku: string;
  title: string;
  url: string;
  brandId: string | null;
  tier: TierId | null;
  price: number;
  listPrice: number;
  crawledAt: string;
}

export interface PriceStats {
  n: number;
  min: number;
  median: number;
  max: number;
}

export interface ProductSnapshot {
  productId: string;
  keyword: string;
  /** In-stock, priced listings found for this keyword. */
  samples: number;
  /** Samples whose title matched a brand in the reference library. */
  matched: number;
  overall: PriceStats | null;
  byTier: Partial<Record<TierId, PriceStats>>;
  error?: string;
}

export interface SnapshotPayload {
  id: string;
  quarter: QuarterId;
  label: string;
  crawledAt: string;
  platform: string;
  platformName: string;
  cityCode: string;
  keywords: number;
  keywordsDone: number;
  samples: number;
  matchedSamples: number;
  products: Record<string, ProductSnapshot>;
}

/* ───────────────────────── Calendar helpers ───────────────────────── */

export function quarterFromDate(date: Date): QuarterId {
  const month = date.getUTCMonth(); // 0-11
  if (month < 3) return "q1";
  if (month < 6) return "q2";
  if (month < 9) return "q3";
  return "q4";
}

export function quarterLabel(date: Date): string {
  return `${date.getUTCFullYear()}-${quarterFromDate(date).toUpperCase()}`;
}

/* ───────────────────────── Stats ───────────────────────── */

export function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

export function priceStats(values: number[]): PriceStats | null {
  if (!values.length) return null;
  return {
    n: values.length,
    min: Math.round(Math.min(...values)),
    median: Math.round(median(values)),
    max: Math.round(Math.max(...values)),
  };
}

/** Aggregate priced samples into overall + per-tier statistics. */
export function aggregateProduct(
  productId: string,
  keyword: string,
  samples: Array<{ price: number; tier: TierId | null }>,
): ProductSnapshot {
  const byTier: Partial<Record<TierId, PriceStats>> = {};
  const buckets: Record<TierId, number[]> = {
    entry: [],
    mid: [],
    premium: [],
    luxury: [],
  };
  let matched = 0;
  for (const sample of samples) {
    if (sample.tier) {
      buckets[sample.tier].push(sample.price);
      matched += 1;
    }
  }
  for (const tier of Object.keys(buckets) as TierId[]) {
    const stats = priceStats(buckets[tier]);
    if (stats) byTier[tier] = stats;
  }
  return {
    productId,
    keyword,
    samples: samples.length,
    matched,
    overall: priceStats(samples.map((sample) => sample.price)),
    byTier,
  };
}

/* ───────────────────────── Brand matching ───────────────────────── */

interface BrandPattern {
  brand: Brand;
  /** Lower-cased literal to look for in the lower-cased title. */
  needle: string;
  /** Latin names need non-alphanumeric boundaries so "On" / "GU" don't match inside words. */
  boundary: boolean;
  weight: number;
  /** Position in the weight-sorted list; breaks ties like the original scan. */
  order: number;
}

/** Brand patterns bucketed by their first character (lower-cased). */
const BRAND_BUCKETS: Map<string, BrandPattern[]> = (() => {
  const patterns: Omit<BrandPattern, "order">[] = [];
  for (const brand of BRANDS) {
    const zh = brand.zh.trim();
    if (zh && zh !== brand.name && zh.length >= 2) {
      patterns.push({
        brand,
        needle: zh.toLowerCase(),
        boundary: false,
        weight: zh.length,
      });
    }
    const latin = brand.name.trim();
    // Latin names need ≥ 3 chars and non-alphanumeric boundaries so that
    // short names like "On" or "GU" don't match inside ordinary words.
    if (latin.length >= 3 && /^[A-Za-z0-9]/.test(latin)) {
      patterns.push({
        brand,
        needle: latin.toLowerCase(),
        boundary: true,
        weight: latin.length + 0.5,
      });
    }
  }
  patterns.sort((a, b) => b.weight - a.weight);
  const buckets = new Map<string, BrandPattern[]>();
  patterns.forEach((pattern, order) => {
    const key = pattern.needle[0];
    const list = buckets.get(key);
    if (list) list.push({ ...pattern, order });
    else buckets.set(key, [{ ...pattern, order }]);
  });
  return buckets;
})();

function isAsciiAlnum(char: string | undefined): boolean {
  if (!char) return false;
  const code = char.charCodeAt(0);
  return (
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122)
  );
}

/**
 * Match a listing title against the reference brand library (longest name wins).
 * Scans the title once and only tests patterns that start with the current
 * character — far cheaper than one RegExp per brand, which matters for the
 * Workers free-plan CPU budget.
 */
export function matchBrand(title: string): Brand | null {
  const lower = title.toLowerCase();
  let best: BrandPattern | null = null;
  for (let i = 0; i < lower.length; i += 1) {
    const bucket = BRAND_BUCKETS.get(lower[i]);
    if (!bucket) continue;
    for (const entry of bucket) {
      if (best && entry.weight < best.weight) continue;
      if (!lower.startsWith(entry.needle, i)) continue;
      if (
        entry.boundary &&
        (isAsciiAlnum(lower[i - 1]) ||
          isAsciiAlnum(lower[i + entry.needle.length]))
      ) {
        continue;
      }
      if (
        !best ||
        entry.weight > best.weight ||
        (entry.weight === best.weight && entry.order < best.order)
      ) {
        best = entry;
      }
    }
  }
  return best?.brand ?? null;
}

/* ───────────────────────── Suning: search listing ───────────────────────── */

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(text: string): string {
  return decodeEntities(text.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse product cards out of a Suning search document.
 * Each card carries `datasku="<sku>|||||<bizCode>||"` (or `||zl|||` for the
 * big-image template) and a link to `//product.suning.com/<biz>/<sku>.html`
 * followed by the title.
 */
export function parseSuningListings(html: string, limit = DEFAULT_LIMIT): CrawlListing[] {
  const listings: CrawlListing[] = [];
  const seen = new Set<string>();
  const marker = /datasku="(\d+)\|\|[a-z]*\|\|\|(\d+)\|\|"/g;
  let match: RegExpExecArray | null;
  while ((match = marker.exec(html)) && listings.length < limit) {
    const sku = match[1];
    const bizCode = match[2];
    if (seen.has(sku)) continue;
    const window = html.slice(match.index, match.index + 2600);
    const link = /href="(\/\/product\.suning\.com\/\d+\/\d+\.html)"[^>]*>([\s\S]{4,400}?)<\/a>/.exec(window);
    if (!link) continue;
    const title = stripTags(link[2]);
    if (title.length < 4) continue;
    seen.add(sku);
    listings.push({ sku, bizCode, title, url: `https:${link[1]}` });
  }
  return listings;
}

export function buildSuningPriceUrl(
  listings: CrawlListing[],
  cityCode: string,
  callback: string,
): string {
  const keys = listings
    .map((item) => `${item.sku.padStart(18, "0")}_____R9001189_${item.bizCode}__`)
    .join(",");
  return `https://ds.suning.com/ds/generalForTile/${keys}-${cityCode}-2-${listings[0].bizCode}-1--${callback}.jsonp?callback=${callback}`;
}

interface SuningPriceRow {
  cmmdtyCode?: string;
  price?: string;
  arrivalPrice?: string;
  invStatus?: string;
}

/** Parse the JSONP price batch into a sku → price map. */
export function parseSuningPrices(text: string): Map<string, CrawlPrice> {
  const map = new Map<string, CrawlPrice>();
  const start = text.indexOf("(");
  const end = text.lastIndexOf(")");
  if (start < 0 || end <= start) return map;
  let json: { rs?: SuningPriceRow[] };
  try {
    json = JSON.parse(text.slice(start + 1, end)) as { rs?: SuningPriceRow[] };
  } catch {
    return map;
  }
  for (const row of json.rs ?? []) {
    if (!row.cmmdtyCode) continue;
    const list = Number(row.price);
    const arrival = Number(row.arrivalPrice);
    const hasList = Number.isFinite(list) && list > 0;
    const hasArrival = Number.isFinite(arrival) && arrival > 0;
    const price = hasArrival ? arrival : hasList ? list : 0;
    if (price < 5 || price > 2_000_000) continue;
    map.set(String(Number(row.cmmdtyCode)), {
      price,
      listPrice: hasList ? list : price,
      inStock: row.invStatus === "1",
    });
  }
  return map;
}

async function fetchText(
  fetchImpl: typeof fetch,
  url: string,
  headers: Record<string, string>,
): Promise<string> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetchImpl(url, { headers });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

/** Fetch and price the listings for one keyword. Returns valid samples only. */
export async function crawlKeyword(
  productId: string,
  keyword: string,
  options: CrawlOptions = {},
): Promise<PriceSample[]> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const cityCode = options.cityCode ?? DEFAULT_CITY_CODE;
  const limit = options.limit ?? DEFAULT_LIMIT;
  const crawledAt = options.crawledAt ?? new Date().toISOString();

  const html = await fetchText(
    fetchImpl,
    `https://search.suning.com/${encodeURIComponent(keyword)}/`,
    { "User-Agent": BROWSER_UA, "Accept-Language": "zh-CN" },
  );
  const listings = parseSuningListings(html, limit).filter(
    (listing) => !EXCLUDE_TITLE.test(listing.title),
  );
  if (!listings.length) return [];

  const priceText = await fetchText(
    fetchImpl,
    buildSuningPriceUrl(listings, cityCode, "dsPriceBatch"),
    {
      "User-Agent": BROWSER_UA,
      "Accept-Language": "zh-CN",
      Referer: "https://search.suning.com/",
    },
  );
  const prices = parseSuningPrices(priceText);

  const samples: PriceSample[] = [];
  for (const listing of listings) {
    const quote = prices.get(listing.sku);
    if (!quote || !quote.inStock) continue;
    const brand = matchBrand(listing.title);
    samples.push({
      productId,
      platform: PLATFORM,
      sku: listing.sku,
      title: listing.title.slice(0, 120),
      url: listing.url,
      brandId: brand?.id ?? null,
      tier: brand?.tier ?? null,
      price: quote.price,
      listPrice: quote.listPrice,
      crawledAt,
    });
  }
  return samples;
}

export interface CrawlProductResult {
  snapshot: ProductSnapshot;
  samples: PriceSample[];
}

/** Crawl one product keyword and return its samples plus aggregated stats. */
export async function crawlProduct(
  productId: string,
  keyword: string,
  options: CrawlOptions = {},
): Promise<CrawlProductResult> {
  try {
    const samples = await crawlKeyword(productId, keyword, options);
    return { snapshot: aggregateProduct(productId, keyword, samples), samples };
  } catch (error) {
    return {
      snapshot: {
        productId,
        keyword,
        samples: 0,
        matched: 0,
        overall: null,
        byTier: {},
        error: error instanceof Error ? error.message : String(error),
      },
      samples: [],
    };
  }
}

/** Catalog products paired with their crawl keyword, in catalog order. */
export const CRAWL_TARGETS: Array<{ productId: string; keyword: string }> =
  PRODUCTS.map((product) => ({
    productId: product.id,
    keyword: SEARCH_KEYWORDS[product.id] ?? product.name,
  }));

/** Run `worker` over `items` with at most `concurrency` in flight. */
export async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  async function run(): Promise<void> {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(concurrency, items.length)) }, run),
  );
  return results;
}

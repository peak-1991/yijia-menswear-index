import fs from "node:fs";
import path from "node:path";
import { BRAND_MAP, BRANDS } from "../src/data/brands";
import { CATEGORY_MAP, PRODUCTS } from "../src/data/catalog";
import { CITIES } from "../src/data/cities";
import { CAMPAIGNS, QUARTERS } from "../src/data/seasons";
import { LATEST_SNAPSHOT } from "../src/data/snapshots";
import { TIER_ORDER as TIER_IDS } from "../src/data/tiers";
import type { TierId } from "../src/data/types";
import { SEARCH_KEYWORDS } from "../worker/keywords";
import { getItemPricing } from "../src/lib/pricing";

const errors: string[] = [];
const warnings: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function warn(message: string) {
  warnings.push(message);
}

/** Same definition as src/lib/pricing.ts: average of the two middle values for even counts. */
function calcMedian(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

// ── Catalog integrity ──────────────────────────────────────────────
const productIds = new Set<string>();
const usedBrands = new Set<string>();

for (const product of PRODUCTS) {
  if (productIds.has(product.id)) fail(`Duplicate product id: ${product.id}`);
  productIds.add(product.id);
  if (!CATEGORY_MAP[product.categoryId]) {
    fail(`${product.id}: unknown category ${product.categoryId}`);
  }
  for (const tier of TIER_IDS) {
    const offers = product.offers[tier];
    if (!offers || offers.length < 3) {
      fail(`${product.id}/${tier}: expected at least 3 offers`);
      continue;
    }
    const seenInTier = new Set<string>();
    for (const offer of offers) {
      const brand = BRAND_MAP[offer.brandId];
      if (!brand) {
        fail(`${product.id}/${tier}: unknown brand ${offer.brandId}`);
        continue;
      }
      if (seenInTier.has(offer.brandId)) {
        fail(`${product.id}/${tier}: duplicate brand ${offer.brandId}`);
      }
      seenInTier.add(offer.brandId);
      usedBrands.add(offer.brandId);
      if (brand.tier !== tier) {
        fail(
          `${product.id}/${tier}: brand ${brand.id} is filed under ${brand.tier}`,
        );
      }
      if (
        !Array.isArray(offer.price) ||
        offer.price.length !== 2 ||
        !(offer.price[0] > 0) ||
        !(offer.price[1] >= offer.price[0])
      ) {
        fail(`${product.id}/${tier}/${brand.id}: invalid price ${offer.price}`);
      }
    }
    const mids = offers.map((o) => (o.price[0] + o.price[1]) / 2);
    const median = calcMedian(mids);
    if (tier !== "entry") {
      const previous = TIER_IDS[TIER_IDS.indexOf(tier) - 1] as TierId;
      const prevMids = product.offers[previous].map(
        (o) => (o.price[0] + o.price[1]) / 2,
      );
      const prevMedian = calcMedian(prevMids);
      if (median <= prevMedian) {
        warn(
          `${product.id}: ${tier} median (${median}) is not above ${previous} (${prevMedian})`,
        );
      }
    }
  }
}

for (const brand of BRANDS) {
  if (!usedBrands.has(brand.id)) {
    fail(`Brand never used in catalog: ${brand.id}`);
  }
  if (!/^https?:\/\//.test(brand.site)) {
    fail(`Brand ${brand.id}: site should be http(s)`);
  }
}

const categoriesWithProducts = new Set(PRODUCTS.map((p) => p.categoryId));
for (const categoryId of Object.keys(CATEGORY_MAP)) {
  if (!categoriesWithProducts.has(categoryId as never)) {
    fail(`Category has no products: ${categoryId}`);
  }
}

// ── Illustrative images ────────────────────────────────────────────
let imageCount = 0;
let imageBytes = 0;
for (const product of PRODUCTS) {
  if (product.image !== `/products/${product.id}.jpg`) {
    fail(`${product.id}: unexpected image path ${product.image}`);
  }
  const file = path.join(process.cwd(), "public", product.image);
  if (!fs.existsSync(file)) {
    fail(`${product.id}: missing image ${file}`);
    continue;
  }
  const size = fs.statSync(file).size;
  imageBytes += size;
  if (size < 5_000) fail(`${product.id}: image too small (${size} bytes)`);
  if (size > 400_000) warn(`${product.id}: image is large (${Math.round(size / 1024)} KB)`);
  imageCount += 1;
}

// ── Crawl keywords ─────────────────────────────────────────────────
for (const product of PRODUCTS) {
  const keyword = SEARCH_KEYWORDS[product.id];
  if (!keyword || keyword.length < 2) {
    fail(`${product.id}: missing crawl keyword in worker/keywords.ts`);
  }
}
for (const id of Object.keys(SEARCH_KEYWORDS)) {
  if (!productIds.has(id)) fail(`worker/keywords.ts: unknown product id ${id}`);
}

// ── Bundled quarterly snapshot ─────────────────────────────────────
const snapshot = LATEST_SNAPSHOT;
let snapshotSamples = 0;
let snapshotZero = 0;
for (const product of PRODUCTS) {
  const entry = snapshot.products[product.id];
  if (!entry) {
    fail(`snapshot ${snapshot.id}: missing product ${product.id}`);
    continue;
  }
  snapshotSamples += entry.samples;
  if (entry.samples === 0) snapshotZero += 1;
  if (entry.samples > 0 && !entry.overall) {
    fail(`snapshot ${snapshot.id}/${product.id}: samples without overall stats`);
  }
  if (entry.overall) {
    const { n, min, median, max } = entry.overall;
    if (n !== entry.samples) fail(`snapshot ${snapshot.id}/${product.id}: n ${n} ≠ samples ${entry.samples}`);
    if (!(min <= median && median <= max)) fail(`snapshot ${snapshot.id}/${product.id}: invalid overall stats`);
  }
  for (const [tier, stats] of Object.entries(entry.byTier)) {
    if (!stats) continue;
    if (!(stats.min <= stats.median && stats.median <= stats.max)) {
      fail(`snapshot ${snapshot.id}/${product.id}/${tier}: invalid tier stats`);
    }
  }
  const tierTotal = Object.values(entry.byTier).reduce((sum, stats) => sum + (stats?.n ?? 0), 0);
  if (tierTotal !== entry.matched) {
    fail(`snapshot ${snapshot.id}/${product.id}: tier sample total ${tierTotal} ≠ matched ${entry.matched}`);
  }
}
if (snapshotSamples !== snapshot.samples) {
  fail(`snapshot ${snapshot.id}: product sample sum ${snapshotSamples} ≠ total ${snapshot.samples}`);
}
if (snapshot.keywords !== PRODUCTS.length) {
  fail(`snapshot ${snapshot.id}: keywords ${snapshot.keywords} ≠ products ${PRODUCTS.length}`);
}
if (snapshot.keywordsDone > snapshot.keywords) {
  fail(`snapshot ${snapshot.id}: keywordsDone ${snapshot.keywordsDone} > keywords ${snapshot.keywords}`);
}
if (!(QUARTERS.some((q) => q.id === snapshot.quarter))) {
  fail(`snapshot ${snapshot.id}: unknown quarter ${snapshot.quarter}`);
}

// ── Scenario sanity: every quarter × campaign × city stays well-formed ──
let scenarioChecks = 0;
const orderWarnings = new Set<string>();
for (const product of PRODUCTS) {
  for (const quarter of QUARTERS) {
    for (const campaign of CAMPAIGNS) {
      for (const city of CITIES) {
        const pricing = getItemPricing(product, city, {
          quarter: quarter.id,
          campaign: campaign.id,
        });
        scenarioChecks += 1;
        for (const tierPricing of pricing.tiers) {
          const label = `${product.id}/${quarter.id}/${campaign.id}/${city.id}/${tierPricing.tier}`;
          if (!(tierPricing.combinedFactor > 0.2 && tierPricing.combinedFactor <= 1.1)) {
            fail(`${label}: combined factor ${tierPricing.combinedFactor.toFixed(3)} out of range`);
          }
          if (!(tierPricing.range[0] > 0 && tierPricing.range[1] >= tierPricing.range[0])) {
            fail(`${label}: invalid scenario range ${tierPricing.range}`);
          }
          if (!(tierPricing.typical >= tierPricing.range[0] && tierPricing.typical <= tierPricing.range[1])) {
            fail(`${label}: typical ${tierPricing.typical} outside range ${tierPricing.range}`);
          }
        }
        for (let i = 1; i < pricing.tiers.length; i += 1) {
          if (pricing.tiers[i].typical <= pricing.tiers[i - 1].typical) {
            orderWarnings.add(
              `${product.id}/${quarter.id}/${campaign.id}: ${pricing.tiers[i].tier} typical not above ${pricing.tiers[i - 1].tier} in some cities`,
            );
          }
        }
      }
    }
  }
}
for (const message of orderWarnings) warn(message);

// ── City factors ───────────────────────────────────────────────────
if (CITIES.length !== 10) warn(`Expected 10 cities, found ${CITIES.length}`);
for (const tier of TIER_IDS) {
  const mean =
    CITIES.reduce((acc, city) => acc + city.factors[tier], 0) / CITIES.length;
  if (Math.abs(mean - 1) > 0.01) {
    fail(`City factors for ${tier} average ${mean.toFixed(3)} (expected ≈ 1.00)`);
  }
  console.log(
    `city mean ${tier.padEnd(7)} = ${mean.toFixed(3)} | ` +
      CITIES.map((c) => `${c.name}:${c.factors[tier].toFixed(2)}`).join(" "),
  );
}

const offerCount = PRODUCTS.reduce(
  (sum, product) =>
    sum + TIER_IDS.reduce((n, tier) => n + product.offers[tier].length, 0),
  0,
);

console.log(
  `\nSummary: ${PRODUCTS.length} products, ${offerCount} offers, ${BRANDS.length} brands (${usedBrands.size} used), ${CITIES.length} cities, ${Object.keys(CATEGORY_MAP).length} categories`,
);
console.log(
  `Images: ${imageCount}/${PRODUCTS.length} present, ${(imageBytes / 1024 / 1024).toFixed(1)} MB total`,
);
console.log(
  `Snapshot: ${snapshot.id} · ${snapshot.keywordsDone}/${snapshot.keywords} keywords · ${snapshot.samples} samples · ${snapshot.matchedSamples} brand-matched · ${snapshotZero} product(s) with 0 samples`,
);
console.log(
  `Scenarios: ${scenarioChecks} checks (${PRODUCTS.length} products × ${QUARTERS.length} quarters × ${CAMPAIGNS.length} campaigns × ${CITIES.length} cities)`,
);
for (const category of Object.values(CATEGORY_MAP)) {
  const count = PRODUCTS.filter((p) => p.categoryId === category.id).length;
  console.log(`  ${category.name.padEnd(5)} ${count} 个细分品类`);
}

if (warnings.length) {
  console.log("\nWarnings:");
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error("\nErrors:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("\nData validation passed.");

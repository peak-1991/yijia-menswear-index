/**
 * 数据完整性校验：`npm run validate:data`
 * 检查东莞男装品牌、商圈/市场/商场、门店与来源之间的引用关系。
 */
import { BRANDS, BRAND_MAP } from "../src/data/brands";
import { PRODUCTS } from "../src/data/catalog";
import { SOURCES, SOURCE_MAP } from "../src/data/sources";
import { STORES } from "../src/data/stores";
import { TIER_MAP } from "../src/data/tiers";
import { TOWNS_META_LIST, TOWN_META } from "../src/data/towns";
import { VENUES, VENUE_KIND_LABEL, VENUE_MAP } from "../src/data/venues";

const DG_BRANDS = BRANDS.filter((brand) => brand.scope);

const errors: string[] = [];
const warnings: string[] = [];

function checkUnique(label: string, ids: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (!id) errors.push(`${label}: 存在空 id`);
    if (seen.has(id)) errors.push(`${label}: id 重复 → ${id}`);
    seen.add(id);
  }
}

function checkSourceRefs(label: string, sourceIds: string[]) {
  if (!sourceIds.length) errors.push(`${label}: 缺少来源`);
  for (const id of sourceIds) {
    if (!SOURCE_MAP[id]) errors.push(`${label}: 未知来源 → ${id}`);
  }
}

checkUnique("brands", BRANDS.map((b) => b.id));
checkUnique("venues", VENUES.map((v) => v.id));
checkUnique("stores", STORES.map((s) => s.id));
checkUnique("sources", SOURCES.map((s) => s.id));
checkUnique("towns", TOWNS_META_LIST.map((t) => t.name));

for (const brand of DG_BRANDS) {
  if (!TIER_MAP[brand.tier]) errors.push(`brand ${brand.id}: 未知档次 ${brand.tier}`);
  if (brand.scope === "local" && !brand.lines?.length) {
    errors.push(`brand ${brand.id}: 本地品牌缺少男装品类标签`);
  }
  if (!brand.intro || brand.intro.length < 12) errors.push(`brand ${brand.id}: 简介过短`);
  checkSourceRefs(`brand ${brand.id}`, brand.sourceIds ?? []);
  if (brand.scope === "local" && !brand.localFootprint) {
    errors.push(`brand ${brand.id}: 本地品牌缺少「在东莞的落点」`);
  }
}

/* ── 价格参考核心：68 个男装品类（外套 / 上装 / 裤装）、三档报价；只允许东莞有店品牌出现在报价里 ── */
checkUnique("products", PRODUCTS.map((p) => p.id));
const TIER_KEYS = ["entry", "mid", "premium"] as const;
const tierCovered: Record<string, number> = { entry: 0, mid: 0, premium: 0 };
const tierOffers: Record<string, number> = { entry: 0, mid: 0, premium: 0 };
let totalOffers = 0;
let fullyCoveredProducts = 0;
let partialProducts = 0;
for (const product of PRODUCTS) {
  let coveredCount = 0;
  for (const tier of TIER_KEYS) {
    const offers = product.offers[tier] ?? [];
    if (offers.length) {
      coveredCount += 1;
      tierCovered[tier] += 1;
      tierOffers[tier] += offers.length;
    }
    for (const offer of offers) {
      totalOffers += 1;
      if (!BRAND_MAP[offer.brandId]) {
        errors.push(`product ${product.id}/${tier}: 未知品牌 ${offer.brandId}`);
      } else if (!BRAND_MAP[offer.brandId].scope) {
        errors.push(
          `product ${product.id}/${tier}: 参考品牌 ${offer.brandId} 不是东莞有店/本地品牌，不应出现在报价中`,
        );
      }
      const [low, high] = offer.price;
      if (!(low > 0 && high >= low)) errors.push(`product ${product.id}/${tier}: 价格区间异常 ${offer.price}`);
    }
  }
  if (coveredCount === 0) {
    errors.push(`product ${product.id}: 没有任何东莞有店品牌的参考报价`);
  } else if (coveredCount === TIER_KEYS.length) {
    fullyCoveredProducts += 1;
  } else {
    partialProducts += 1;
  }
}

const storesByBrand = new Map<string, number>();
const storesByVenue = new Map<string, number>();
const venueIds = new Set(VENUES.map((v) => v.id));
const brandIds = new Set(BRANDS.map((b) => b.id));

for (const store of STORES) {
  if (!brandIds.has(store.brandId)) {
    errors.push(`store ${store.id}: 未知品牌 ${store.brandId}`);
  }
  storesByBrand.set(store.brandId, (storesByBrand.get(store.brandId) ?? 0) + 1);
  if (store.venueId) {
    if (!venueIds.has(store.venueId)) {
      errors.push(`store ${store.id}: 未知商场 ${store.venueId}`);
    } else {
      const venue = VENUE_MAP[store.venueId];
      if (venue.town !== store.town) {
        errors.push(
          `store ${store.id}: town ${store.town} 与所在商场 ${venue.id} 的 town ${venue.town} 不一致`,
        );
      }
    }
    storesByVenue.set(store.venueId, (storesByVenue.get(store.venueId) ?? 0) + 1);
  }
  if (!store.town || !TOWN_META[store.town]) {
    errors.push(`store ${store.id}: 未登记的镇街 ${store.town}`);
  }
  if (!store.place || !store.address) errors.push(`store ${store.id}: 缺少门店名或地址`);
  checkSourceRefs(`store ${store.id}`, store.sourceIds);
}

for (const brand of DG_BRANDS) {
  if (brand.scope === "present" && !storesByBrand.get(brand.id)) {
    errors.push(`brand ${brand.id}: 在东莞有门店的品牌必须有至少一条门店记录`);
  }
  if (brand.scope === "local" && !storesByBrand.get(brand.id)) {
    warnings.push(`brand ${brand.id}: 本地品牌暂无已核实零售门店记录（在品牌卡说明落点）`);
  }
}
for (const local of DG_BRANDS.filter((b) => b.scope === "local")) {
  if (!local.company || !local.founded) {
    errors.push(`local brand ${local.id}: 缺少公司或创立年份`);
  }
}

for (const venue of VENUES) {
  if (!VENUE_KIND_LABEL[venue.kind]) errors.push(`venue ${venue.id}: 未知类型 ${venue.kind}`);
  if (!venue.town || !TOWN_META[venue.town]) errors.push(`venue ${venue.id}: 未登记的镇街 ${venue.town}`);
  if (!venue.menswear.length) errors.push(`venue ${venue.id}: 缺少男装关键词`);
  checkSourceRefs(`venue ${venue.id}`, venue.sourceIds);
  if (venue.kind !== "wholesale" && !storesByVenue.get(venue.id)) {
    errors.push(`venue ${venue.id}: 商场/百货类场所至少应关联一家已核实男装门店`);
  }
  if (venue.kind === "wholesale" && storesByVenue.get(venue.id)) {
    warnings.push(`venue ${venue.id}: 批发市场关联了品牌门店，请确认是否需要`);
  }
}

const referencedSources = new Set<string>();
for (const brand of DG_BRANDS) (brand.sourceIds ?? []).forEach((id) => referencedSources.add(id));
for (const venue of VENUES) venue.sourceIds.forEach((id) => referencedSources.add(id));
for (const store of STORES) store.sourceIds.forEach((id) => referencedSources.add(id));
for (const source of SOURCES) {
  if (!referencedSources.has(source.id)) {
    warnings.push(`source ${source.id}: 未被任何条目引用`);
  }
}

const townsWithData = new Set<string>([
  ...VENUES.map((v) => v.town),
  ...STORES.map((s) => s.town),
]);
for (const town of TOWNS_META_LIST) {
  if (!townsWithData.has(town.name)) {
    warnings.push(`town ${town.name}: 没有关联的商场或门店`);
  }
}

const brandsWithStores = DG_BRANDS.filter((b) => storesByBrand.get(b.id)).length;
const localCount = DG_BRANDS.filter((b) => b.scope === "local").length;

console.log("── 衣价志 · 东莞男装数据校验 ──");
console.log(
  `价格参考：${PRODUCTS.length} 个男装品类 · ${totalOffers} 条报价（只取东莞有店品牌）· ${fullyCoveredProducts} 个品类三档齐全，${partialProducts} 个品类部分档位暂无样本`,
);
console.log(
  `档位覆盖：入门 ${tierCovered.entry}/${PRODUCTS.length}（${tierOffers.entry} 条）· 中端 ${tierCovered.mid}/${PRODUCTS.length}（${tierOffers.mid} 条）· 高端 ${tierCovered.premium}/${PRODUCTS.length}（${tierOffers.premium} 条）`,
);
console.log(`品牌库 ${BRANDS.length}（其中东莞真实品牌 ${DG_BRANDS.length}：本地 ${localCount}，在莞有门店 ${DG_BRANDS.length - localCount}；有门店记录 ${brandsWithStores}）`);
console.log(`场所 ${VENUES.length}（${Object.entries(VENUE_KIND_LABEL).map(([k, v]) => `${v} ${VENUES.filter((x) => x.kind === k).length}`).join("，")}）`);
console.log(`门店记录 ${STORES.length} · 镇街 ${townsWithData.size} · 来源 ${SOURCES.length}`);
if (warnings.length) {
  console.log(`\n提示 ${warnings.length} 条：`);
  warnings.forEach((w) => console.log(`  · ${w}`));
}
if (errors.length) {
  console.error(`\n✗ 校验失败，共 ${errors.length} 条错误：`);
  errors.forEach((e) => console.error(`  · ${e}`));
  process.exit(1);
}
console.log(`\n✓ 校验通过${warnings.length ? "（含提示项）" : ""}`);

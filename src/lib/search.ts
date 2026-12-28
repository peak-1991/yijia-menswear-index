import { BRAND_MAP, DONGGUAN_BRANDS } from "@/data/brands";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { STORES } from "@/data/stores";
import { TIER_MAP } from "@/data/tiers";
import { TOWNS_META_LIST } from "@/data/towns";
import { VENUES, VENUE_KIND_LABEL, VENUE_MAP } from "@/data/venues";

export type SearchKind = "item" | "brand" | "venue" | "store" | "town";

export interface SearchDoc {
  id: string;
  kind: SearchKind;
  kindLabel: string;
  title: string;
  subtitle: string;
  description: string;
  /** Anchor target for non-item docs. */
  href: string;
  /** Present for product-category docs: selecting it updates the price explorer. */
  itemId?: string;
  meta: string;
  haystack: string;
}

export interface SearchResult extends SearchDoc {
  score: number;
}

export const SEARCH_KIND_LABEL: Record<SearchKind, string> = {
  item: "品类查价",
  brand: "品牌",
  venue: "商场 / 市场",
  store: "门店",
  town: "镇街",
};

export const POPULAR_QUERIES = [
  "羽绒服",
  "T恤",
  "牛仔裤",
  "运动鞋",
  "西装",
  "优衣库",
  "海澜之家",
  "以纯",
  "虎门",
  "奥莱",
  "万达",
  "毛织",
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

const CATEGORY_NAME = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category.name]),
) as Record<string, string>;

function buildDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  /* ── 96 个男装品类：核心查价入口 ── */
  for (const product of PRODUCTS) {
    const categoryName = CATEGORY_NAME[product.categoryId] ?? product.categoryId;
    const availableTiers = (["entry", "mid", "premium"] as const).filter(
      (tier) => (product.offers[tier] ?? []).length > 0,
    );
    const tierText =
      availableTiers.length === 3
        ? "入门 / 中端 / 高端 三档参考价 · 仅东莞有店品牌"
        : availableTiers.length === 0
          ? "暂无东莞在售样本"
          : `${availableTiers.map((tier) => TIER_MAP[tier].short).join(" / ")}参考价 · 部分档位暂无样本`;
    const offerBrands = [
      ...new Set(
        (["entry", "mid", "premium"] as const).flatMap((tier) =>
          (product.offers[tier] ?? []).map((offer) => offer.brandId),
        ),
      ),
    ];
    const brandNames = offerBrands
      .map((id) => {
        const brand = BRAND_MAP[id];
        return brand ? `${brand.name} ${brand.en ?? ""} ${brand.zh}` : "";
      })
      .filter(Boolean)
      .join(" ");
    docs.push({
      id: `item:${product.id}`,
      kind: "item",
      kindLabel: SEARCH_KIND_LABEL.item,
      title: product.name,
      subtitle: `${categoryName} · ${tierText}`,
      description: product.blurb,
      href: "#explorer",
      itemId: product.id,
      meta: product.en,
      haystack: normalize(
        [
          product.name,
          product.en,
          categoryName,
          product.blurb,
          product.unit,
          product.drivers.join(" "),
          product.tip,
          product.season,
          brandNames,
        ].join(" "),
      ),
    });
  }

  /* ── 东莞真实品牌（本地 4 + 在莞有门店 63） ── */
  for (const brand of DONGGUAN_BRANDS) {
    if (!brand.scope) continue;
    const tier = TIER_MAP[brand.tier];
    const scopeLabel = brand.scope === "local" ? "东莞本地品牌" : "在莞有门店";
    docs.push({
      id: `brand:${brand.id}`,
      kind: "brand",
      kindLabel: SEARCH_KIND_LABEL.brand,
      title: brand.name,
      subtitle: `${scopeLabel} · ${tier.name} · ${brand.origin}`,
      description: brand.intro ?? "",
      href: `#brand-${brand.id}`,
      meta: brand.en ?? "",
      haystack: normalize(
        [
          brand.name,
          brand.en ?? "",
          brand.origin,
          brand.company ?? "",
          brand.founded ? `${brand.founded} 年` : "",
          scopeLabel,
          tier.name,
          (brand.lines ?? []).join(" "),
          brand.intro ?? "",
          brand.localFootprint ?? "",
        ].join(" "),
      ),
    });
  }

  /* ── 东莞的商圈 / 市场 / 商场 ── */
  for (const venue of VENUES) {
    const kindLabel = VENUE_KIND_LABEL[venue.kind];
    docs.push({
      id: `venue:${venue.id}`,
      kind: "venue",
      kindLabel: SEARCH_KIND_LABEL.venue,
      title: venue.name,
      subtitle: `${kindLabel} · ${venue.town} · ${venue.address}`,
      description: venue.intro,
      href: `#venue-${venue.id}`,
      meta: kindLabel,
      haystack: normalize(
        [
          venue.name,
          venue.en ?? "",
          venue.aliases?.join(" ") ?? "",
          kindLabel,
          venue.town,
          venue.address,
          venue.intro,
          venue.priceNote,
          venue.menswear.join(" "),
        ].join(" "),
      ),
    });
  }

  /* ── 东莞真实门店 ── */
  for (const store of STORES) {
    const brand = DONGGUAN_BRANDS.find((item) => item.id === store.brandId);
    if (!brand) continue;
    const tier = TIER_MAP[brand.tier];
    const venue = store.venueId ? VENUE_MAP[store.venueId] : undefined;
    docs.push({
      id: `store:${store.id}`,
      kind: "store",
      kindLabel: SEARCH_KIND_LABEL.store,
      title: store.place,
      subtitle: `${brand.name} · ${tier.name} · ${store.town}`,
      description: `${store.address}${venue ? `（${venue.name}）` : ""}`,
      href: `#brand-${brand.id}`,
      meta: brand.en ?? "",
      haystack: normalize(
        [
          store.place,
          store.address,
          store.town,
          brand.name,
          brand.en ?? "",
          tier.name,
          (brand.lines ?? []).join(" "),
          venue?.name ?? "",
          venue?.aliases?.join(" ") ?? "",
        ].join(" "),
      ),
    });
  }

  /* ── 镇街 ── */
  for (const town of TOWNS_META_LIST) {
    docs.push({
      id: `town:${town.name}`,
      kind: "town",
      kindLabel: SEARCH_KIND_LABEL.town,
      title: town.name,
      subtitle: town.title,
      description: town.intro,
      href: "#stores",
      meta: town.title,
      haystack: normalize([town.name, town.title, town.intro].join(" ")),
    });
  }

  return docs;
}

const DOCS: SearchDoc[] = buildDocs();

const KIND_ORDER: Record<SearchKind, number> = {
  item: 0,
  brand: 1,
  venue: 2,
  town: 3,
  store: 4,
};

export function searchAll(rawQuery: string, limit = 40): SearchResult[] {
  const query = normalize(rawQuery);
  if (!query) return [];
  const tokens = query.split(" ").filter(Boolean);
  if (!tokens.length) return [];

  const scored: SearchResult[] = [];
  for (const doc of DOCS) {
    if (!tokens.every((token) => doc.haystack.includes(token))) continue;
    const title = normalize(`${doc.title} ${doc.meta}`);
    const subtitle = normalize(doc.subtitle);
    let score = 1;
    for (const token of tokens) {
      if (title === token) score += 14;
      else if (title.includes(token)) score += 7;
      if (subtitle.includes(token)) score += 3;
    }
    if (title.includes(query)) score += 4;
    scored.push({ ...doc, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      KIND_ORDER[a.kind] - KIND_ORDER[b.kind] ||
      a.title.localeCompare(b.title, "zh-Hans-CN"),
  );
  return scored.slice(0, limit);
}

export function countDocsByKind(): Record<SearchKind, number> {
  const counts: Record<SearchKind, number> = {
    item: 0,
    brand: 0,
    venue: 0,
    store: 0,
    town: 0,
  };
  for (const doc of DOCS) counts[doc.kind] += 1;
  return counts;
}

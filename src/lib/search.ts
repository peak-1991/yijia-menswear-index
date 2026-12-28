import { BRAND_MAP } from "@/data/brands";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { TIER_MAP } from "@/data/tiers";

export interface SearchDoc {
  id: string;
  /** Product-category docs only: selecting one updates the price explorer. */
  itemId: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  haystack: string;
}

export interface SearchResult extends SearchDoc {
  score: number;
}

export const POPULAR_QUERIES = [
  "羽绒服",
  "T恤",
  "牛仔裤",
  "衬衫",
  "夹克",
  "卫衣",
  "风衣",
  "运动裤",
  "冲锋衣",
  "休闲裤",
  "针织衫",
  "Polo",
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

const CATEGORY_NAME = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category.name]),
) as Record<string, string>;

function buildDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  /* ── 全部男装品类（外套 / 上装 / 裤装）：核心查价入口 ── */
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
      itemId: product.id,
      title: product.name,
      subtitle: `${categoryName} · ${tierText}`,
      description: product.blurb,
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

  return docs;
}

const DOCS: SearchDoc[] = buildDocs();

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
      b.score - a.score || a.title.localeCompare(b.title, "zh-Hans-CN"),
  );
  return scored.slice(0, limit);
}

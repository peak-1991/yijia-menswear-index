/* ───────────────────────── 价格参考（核心） ───────────────────────── */

export type TierId = "entry" | "mid" | "premium";

export type CategoryId =
  | "outerwear"
  | "tops"
  | "bottoms"
  | "footwear"
  | "accessories"
  | "underwear"
  | "formal"
  | "watches"
  | "sport";

/** The site is scoped to Dongguan only. */
export type CityId = "dongguan";

/** 品类季节属性，仅用于图鉴标签，不参与价格计算。 */
export type ProductSeason = "aw" | "ss" | "mid" | "all";

export interface TierMeta {
  id: TierId;
  index: number;
  name: string;
  short: string;
  en: string;
  tagline: string;
  description: string;
  color: string;
  darkColor: string;
  soft: string;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  en: string;
  blurb: string;
}

/** local = 东莞土生土长；present = 在东莞有真实门店；无 scope 的仅为原始品牌资料，不进入报价。 */
export type BrandScope = "local" | "present";

export interface Brand {
  id: string;
  /** 展示名（中文名优先）。 */
  name: string;
  /** 英文名 / 拉丁名。 */
  en?: string;
  zh: string;
  origin: string;
  tier: TierId;
  site?: string;
  note?: string;
  /* ── 东莞真实品牌信息（仅 scope 有值时存在） ── */
  scope?: BrandScope;
  founded?: string;
  company?: string;
  intro?: string;
  lines?: string[];
  localFootprint?: string;
  sourceIds?: string[];
}

export interface BrandOffer {
  brandId: string;
  /** Reference range in CNY before Dongguan factors. */
  price: [number, number];
  /** Representative product or line. */
  product: string;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  en: string;
  unit: string;
  season: ProductSeason;
  blurb: string;
  drivers: string[];
  tip: string;
  image: string;
  offers: Record<TierId, BrandOffer[]>;
}

export type ProductDraft = Omit<Product, "image">;

export interface City {
  id: CityId;
  name: string;
  province: string;
  en: string;
  /** 东莞终端价系数（相对公开零售参考基准 1.00），按入门 / 中端 / 高端。 */
  factors: Record<TierId, number>;
  tagline: string;
  note: string;
  tip: string;
  areas: string[];
}

/* ───────────────────────── 东莞真实信息 ───────────────────────── */

export type VenueKind = "wholesale" | "mall" | "outlet" | "department";

export interface Venue {
  id: string;
  name: string;
  en?: string;
  kind: VenueKind;
  town: string;
  address: string;
  opened?: string;
  scale?: string;
  intro: string;
  priceNote: string;
  menswear: string[];
  aliases?: string[];
  sourceIds: string[];
}

export interface Store {
  id: string;
  brandId: string;
  venueId?: string;
  town: string;
  place: string;
  address: string;
  sourceIds: string[];
}

export interface Source {
  id: string;
  name: string;
  kind: string;
  url?: string;
  usage: string;
  accessed: string;
  note?: string;
}

export interface TownMeta {
  name: string;
  title: string;
  intro: string;
}

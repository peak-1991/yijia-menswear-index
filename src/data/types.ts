export type TierId = "entry" | "mid" | "premium" | "luxury";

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

export type CityId =
  | "dongguan"
  | "guangzhou"
  | "shenzhen"
  | "hongkong"
  | "shanghai"
  | "beijing"
  | "hangzhou"
  | "chengdu"
  | "wuhan"
  | "changsha";

export type QuarterId = "q1" | "q2" | "q3" | "q4";

export type CampaignId =
  | "regular"
  | "clearance"
  | "618"
  | "double11"
  | "double12"
  | "newyear";

/** Demand season of a product, used for the quarterly price factor. */
export type ProductSeason = "aw" | "ss" | "mid" | "all";

export interface TierMeta {
  id: TierId;
  index: number;
  name: string;
  short: string;
  en: string;
  tagline: string;
  description: string;
  /** Ordinal ramp step for light chart surfaces. Validated as a 4-step single-hue ramp. */
  color: string;
  /** Ordinal ramp step for the dark hero card. Validated against its dark surface. */
  darkColor: string;
  /** Very light wash used behind small labels. */
  soft: string;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  en: string;
  blurb: string;
}

export interface Brand {
  id: string;
  name: string;
  zh: string;
  origin: string;
  tier: TierId;
  site: string;
  note: string;
}

export interface BrandOffer {
  brandId: string;
  /** National reference range in CNY, regular retail / common transaction price. */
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
  /** Demand season used for the quarterly factor. */
  season: ProductSeason;
  blurb: string;
  /** Factors that move price within this category. */
  drivers: string[];
  /** Practical buying advice. */
  tip: string;
  /** Local illustrative image under /public. Derived from the product id. */
  image: string;
  offers: Record<TierId, BrandOffer[]>;
}

/** Product definition before the image path is derived from the id. */
export type ProductDraft = Omit<Product, "image">;

export interface City {
  id: CityId;
  name: string;
  province: string;
  en: string;
  /** City terminal-price factor by tier, normalised so the 10-city average is 1.00. */
  factors: Record<TierId, number>;
  tagline: string;
  note: string;
  tip: string;
  areas: string[];
}

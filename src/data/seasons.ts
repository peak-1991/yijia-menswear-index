import type { CampaignId, CategoryId, ProductSeason, QuarterId, TierId } from "./types";

export interface QuarterMeta {
  id: QuarterId;
  name: string;
  months: string;
  season: string;
  en: string;
  note: string;
}

/** Calendar quarters used for the seasonal demand factor. */
export const QUARTERS: QuarterMeta[] = [
  {
    id: "q1",
    name: "Q1",
    months: "1–3 月",
    season: "冬春",
    en: "Jan–Mar",
    note: "冬装收尾清仓，春装上市，年货节与春节礼赠集中",
  },
  {
    id: "q2",
    name: "Q2",
    months: "4–6 月",
    season: "春夏",
    en: "Apr–Jun",
    note: "夏装应季，618 大促开启，也是羽绒服等冬装反季捡漏窗口",
  },
  {
    id: "q3",
    name: "Q3",
    months: "7–9 月",
    season: "夏秋",
    en: "Jul–Sep",
    note: "夏装季末清仓，秋装陆续上新，反季冬装价格见底",
  },
  {
    id: "q4",
    name: "Q4",
    months: "10–12 月",
    season: "秋冬",
    en: "Oct–Dec",
    note: "冬装应季，双11 / 双12 全年力度最大，大衣羽绒服集中成交",
  },
];

export const QUARTER_MAP = Object.fromEntries(
  QUARTERS.map((quarter) => [quarter.id, quarter]),
) as Record<QuarterId, QuarterMeta>;

export interface SeasonMeta {
  id: ProductSeason;
  name: string;
  en: string;
  note: string;
  /** Practical advice on when this season type is cheapest. */
  buyWindow: string;
}

export const SEASONS: Record<ProductSeason, SeasonMeta> = {
  aw: {
    id: "aw",
    name: "秋冬款",
    en: "AW",
    note: "Q4 应季价最坚挺，Q2 / Q3 进入反季折扣区",
    buyWindow: "应季款等双11 / 双12；不急穿可 6·18 反季或 2–3 月清仓入手",
  },
  ss: {
    id: "ss",
    name: "春夏款",
    en: "SS",
    note: "Q2 / Q3 应季，Q4 / Q1 为反季与清仓价",
    buyWindow: "5–6 月 618 买应季款，8–9 月季末清仓最便宜，冬季反季也可捡漏",
  },
  mid: {
    id: "mid",
    name: "春秋款",
    en: "MID",
    note: "Q1 / Q3 换季应季，Q2 / Q4 略有松动",
    buyWindow: "3–4 月与 9–10 月换季时折扣最好，双11 适合补基础款",
  },
  all: {
    id: "all",
    name: "四季款",
    en: "ALL",
    note: "全年需求平稳，价格主要随活动力度波动",
    buyWindow: "双11 与 6·18 力度最大，季末清仓可留意经典款与断码",
  },
};

/**
 * Seasonal demand factor by product season type and quarter.
 * 1.00 = in-season regular price; below 1 = off-season / clearance softening.
 */
export const SEASON_FACTORS: Record<ProductSeason, Record<QuarterId, number>> = {
  aw: { q1: 0.92, q2: 0.78, q3: 0.72, q4: 1.0 },
  ss: { q1: 0.8, q2: 1.0, q3: 0.95, q4: 0.78 },
  mid: { q1: 0.96, q2: 0.9, q3: 1.0, q4: 0.94 },
  all: { q1: 1.0, q2: 1.0, q3: 1.0, q4: 1.0 },
};

export interface CampaignMeta {
  id: CampaignId;
  name: string;
  en: string;
  timing: string;
  note: string;
  /** Typical transaction-price factor vs regular price, before category sensitivity. */
  tierFactor: Record<TierId, number>;
}

export const CAMPAIGNS: CampaignMeta[] = [
  {
    id: "regular",
    name: "日常价",
    en: "Regular",
    timing: "全年",
    note: "无大促时的标价与常规到手价，作为折扣比较的基准",
    tierFactor: { entry: 1, mid: 1, premium: 1, luxury: 1 },
  },
  {
    id: "clearance",
    name: "季末清仓",
    en: "Clearance",
    timing: "1–2 月 / 7–8 月",
    note: "换季清仓，断码与过季款折扣最深，经典款常缺席",
    tierFactor: { entry: 0.6, mid: 0.68, premium: 0.78, luxury: 0.92 },
  },
  {
    id: "618",
    name: "618 大促",
    en: "618 Sale",
    timing: "5 月下旬–6 月",
    note: "年中大促，跨店满减叠加品类券，适合买夏装与反季冬装",
    tierFactor: { entry: 0.72, mid: 0.8, premium: 0.88, luxury: 0.98 },
  },
  {
    id: "double11",
    name: "双11",
    en: "Double 11",
    timing: "10 月下旬–11 月",
    note: "全年力度最大的电商大促，冬装与全年款集中放价",
    tierFactor: { entry: 0.68, mid: 0.76, premium: 0.85, luxury: 0.96 },
  },
  {
    id: "double12",
    name: "双12",
    en: "Double 12",
    timing: "12 月",
    note: "年末返场，力度略低于双11，适合补漏与礼赠",
    tierFactor: { entry: 0.72, mid: 0.8, premium: 0.88, luxury: 0.97 },
  },
  {
    id: "newyear",
    name: "年货节",
    en: "New Year",
    timing: "1 月",
    note: "春节前换新，冬装礼盒与清仓并行，物流截单较早",
    tierFactor: { entry: 0.75, mid: 0.82, premium: 0.9, luxury: 0.98 },
  },
];

export const CAMPAIGN_MAP = Object.fromEntries(
  CAMPAIGNS.map((campaign) => [campaign.id, campaign]),
) as Record<CampaignId, CampaignMeta>;

/**
 * How strongly a category follows platform-wide discounts.
 * 1 = full depth (apparel); lower = shallower discounts (watches, formalwear).
 */
export const CATEGORY_DISCOUNT_SENSITIVITY: Record<CategoryId, number> = {
  outerwear: 1,
  tops: 1,
  bottoms: 1,
  underwear: 1,
  sport: 0.9,
  footwear: 0.9,
  accessories: 0.8,
  formal: 0.75,
  watches: 0.45,
};

/** Defaults reflect the current reference month (2026.12). */
export const DEFAULT_QUARTER: QuarterId = "q4";
export const DEFAULT_CAMPAIGN: CampaignId = "double12";

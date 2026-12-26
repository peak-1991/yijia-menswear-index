import type { TierId, TierMeta } from "./types";

export const TIER_ORDER: TierId[] = ["entry", "mid", "premium", "luxury"];

/**
 * Tier colour is ordinal, not categorical: one warm camel hue, four monotone
 * lightness steps. Validated with the dataviz palette validator:
 *  - light surface #FFFDF9: #C99664, #A86A3D, #7D4726, #4A2718 (all checks pass)
 *  - dark surface  #1E1B17: #8C5A36, #B37749, #D39A66, #EBC79B (all checks pass)
 */
export const TIERS: Record<TierId, TierMeta> = {
  entry: {
    id: "entry",
    index: 1,
    name: "入门优选",
    short: "入门",
    en: "ENTRY",
    tagline: "基础功能与日常耐穿，预算优先",
    description:
      "以基础款、功能面料和高性价比为主。品牌溢价低，促销频繁，适合建立衣橱基本盘。",
    color: "#C99664",
    darkColor: "#8C5A36",
    soft: "#F5EADF",
  },
  mid: {
    id: "mid",
    index: 2,
    name: "大众中端",
    short: "中端",
    en: "MID",
    tagline: "版型、面料与设计感开始拉开差距",
    description:
      "主流商业品牌与设计师入门线集中于此。面料、版型和细节明显升级，是多数人日常消费的主力档。",
    color: "#A86A3D",
    darkColor: "#B37749",
    soft: "#F1E2D6",
  },
  premium: {
    id: "premium",
    index: 3,
    name: "高端品质",
    short: "高端",
    en: "PREMIUM",
    tagline: "面料与工艺升级，轻奢与专业线集中",
    description:
      "轻奢品牌、专业户外线与经典正装品牌的主力价格带。用料、产地与工艺成为主要溢价来源。",
    color: "#7D4726",
    darkColor: "#D39A66",
    soft: "#ECDAD0",
  },
  luxury: {
    id: "luxury",
    index: 4,
    name: "奢侈殿堂",
    short: "奢侈",
    en: "LUXURY",
    tagline: "顶级材质、手工与品牌溢价",
    description:
      "顶级面料、手工工序与强品牌资产叠加。价格上限很高，部分品类与高端档价格带存在重叠。",
    color: "#4A2718",
    darkColor: "#EBC79B",
    soft: "#E7D4CB",
  },
};

export const TIER_LIST: TierMeta[] = TIER_ORDER.map((id) => TIERS[id]);

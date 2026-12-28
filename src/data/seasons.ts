import type { ProductSeason } from "./types";

export interface SeasonMeta {
  id: ProductSeason;
  name: string;
  en: string;
}

/**
 * 品类季节属性：仅用于图鉴上的「秋冬款 / 春夏款 / 春秋款 / 四季款」标签。
 * 不参与任何价格计算——到手参考价只看近 3 个月参考价与东莞城市系数。
 */
export const SEASONS: Record<ProductSeason, SeasonMeta> = {
  aw: { id: "aw", name: "秋冬款", en: "AW" },
  ss: { id: "ss", name: "春夏款", en: "SS" },
  mid: { id: "mid", name: "春秋款", en: "MID" },
  all: { id: "all", name: "四季款", en: "ALL" },
};

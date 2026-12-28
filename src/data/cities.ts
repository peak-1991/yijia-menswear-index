import type { City, CityId, TierId } from "./types";

/**
 * 仅适配东莞市。factors 为东莞终端价相对近 3 个月公开零售参考基准（1.00）的系数，
 * 按入门 / 中端 / 高端分别校准：大众供给充足、奥莱与商场促销频繁，
 * 入门与中端低于公开零售参考基准；高端门店较少，更接近基准。
 */
export const CITIES: City[] = [
  {
    id: "dongguan",
    name: "东莞",
    province: "广东",
    en: "DONGGUAN",
    factors: { entry: 0.91, mid: 0.92, premium: 0.94 },
    tagline: "世界工厂的务实衣橱",
    note: "东莞的大众档供给充足，商场与奥莱折扣频繁，入门与中端到手价低于公开零售参考基准。高端品牌门店相对有限，高端款更多流向深圳、广州与香港，本地系数更接近基准。",
    tip: "入门与中端优先在本地商场、奥莱或虎门服装商圈比价入手；高端款先查深圳 / 广州 / 香港价差，再决定是否出行购买。",
    areas: ["南城 · 国贸城", "鸿福路商圈", "虎门服装商圈"],
  },
];

export const CITY_MAP: Record<CityId, City> = Object.fromEntries(
  CITIES.map((city) => [city.id, city]),
) as Record<CityId, City>;

export const DEFAULT_CITY_ID: CityId = "dongguan";

export const TIER_IDS: TierId[] = ["entry", "mid", "premium"];

/** Mean factor across all tiers, rounded to two decimals. */
export function getCityAverageFactor(city: City): number {
  const sum = TIER_IDS.reduce((acc, tier) => acc + city.factors[tier], 0);
  return Math.round((sum / TIER_IDS.length) * 100) / 100;
}

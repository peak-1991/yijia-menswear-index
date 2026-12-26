import type { City, CityId, TierId } from "./types";

/**
 * City factors are terminal-price multipliers relative to the national baseline.
 * Baseline = average of these 10 sample cities for each tier (≈ 1.00), rounded
 * to two decimals. A factor of 0.91 means the typical local transaction price
 * is about 9% below the national reference for that tier.
 *
 * Factors reflect regular retail / common transaction prices, including normal
 * seasonal promotions and outlets, excluding temporary mega-sales, second-hand,
 * daigou and grey-market channels.
 */
export const CITIES: City[] = [
  {
    id: "dongguan",
    name: "东莞",
    province: "广东",
    en: "DONGGUAN",
    factors: { entry: 0.91, mid: 0.92, premium: 0.94, luxury: 0.97 },
    tagline: "世界工厂的务实衣橱",
    note: "东莞的大众档供给充足，商场与奥莱促销频繁，入门与中端价格在样本城市中处于低位。高端品牌门店相对有限，奢侈档更多流向深圳、广州与香港，本地系数接近全国基准。",
    tip: "入门与中端优先在本地商场、奥莱或虎门服装商圈比价入手；高端与奢侈款先查深圳 / 广州 / 香港价差，再决定是否出行购买。",
    areas: ["南城 · 国贸城", "鸿福路商圈", "虎门服装商圈"],
  },
  {
    id: "guangzhou",
    name: "广州",
    province: "广东",
    en: "GUANGZHOU",
    factors: { entry: 0.95, mid: 0.96, premium: 0.97, luxury: 0.99 },
    tagline: "一线供给，折扣友好",
    note: "天河路与白云奥莱覆盖大众到高端，品牌齐全且促销渠道多，整体价格略低于全国基准；奢侈档接近基准。",
    tip: "大众与高端都好买；奢侈款可对比深圳与香港。逛奥莱时注意核对专柜款号与年份。",
    areas: ["天河路商圈", "北京路步行街", "白云奥莱"],
  },
  {
    id: "shenzhen",
    name: "深圳",
    province: "广东",
    en: "SHENZHEN",
    factors: { entry: 1.01, mid: 1.01, premium: 1.02, luxury: 1.01 },
    tagline: "高端商场密集，全价比例高",
    note: "万象城、海岸城等高端商场密集，高端与奢侈品牌齐全，但折扣相对少；大众档与全国基准基本持平。",
    tip: "高端与奢侈款货全，适合试穿与买当季；想省钱可对比香港，或等季末会员活动。",
    areas: ["罗湖万象城", "南山海岸城", "福田 COCO Park"],
  },
  {
    id: "hongkong",
    name: "香港",
    province: "香港",
    en: "HONG KONG",
    factors: { entry: 0.99, mid: 0.94, premium: 0.90, luxury: 0.84 },
    tagline: "免税与汇率，奢侈档价差最大",
    note: "按人民币折算，香港大众档与内地接近；高端与奢侈档受免税与汇率影响明显，奢侈档为样本最低。价格随汇率波动，不含代购与灰色渠道。",
    tip: "大众档不必专程去香港买；高端与奢侈款价差最大，出行前按实时汇率与内地官方价重新核算。",
    areas: ["尖沙咀广东道", "中环置地广场", "铜锣湾"],
  },
  {
    id: "shanghai",
    name: "上海",
    province: "上海",
    en: "SHANGHAI",
    factors: { entry: 1.10, mid: 1.09, premium: 1.09, luxury: 1.07 },
    tagline: "旗舰店与全价场集中",
    note: "旗舰店、限量款与高运营成本推高终端价格，四个档次系数均为样本最高；大众档因促销少，与低线城市价差最明显。",
    tip: "适合买限量与当季新款；基础款与大众档不必在上海全价入手，可等大促或线上比价。",
    areas: ["南京西路", "淮海中路", "静安嘉里中心"],
  },
  {
    id: "beijing",
    name: "北京",
    province: "北京",
    en: "BEIJING",
    factors: { entry: 1.07, mid: 1.06, premium: 1.07, luxury: 1.06 },
    tagline: "高端供给强，价格偏高",
    note: "三里屯、国贸与 SKP 支撑强高端消费，整体价格高于全国基准；大众档折扣力度弱于华南。",
    tip: "高端与奢侈款货全，适合试穿；大众档可关注电商大促或奥莱。",
    areas: ["三里屯太古里", "国贸商城", "北京 SKP"],
  },
  {
    id: "hangzhou",
    name: "杭州",
    province: "浙江",
    en: "HANGZHOU",
    factors: { entry: 1.02, mid: 1.03, premium: 1.04, luxury: 1.04 },
    tagline: "电商之都，线下偏高端",
    note: "湖滨银泰与杭州大厦高端消费力强，四个档次均略高于全国基准；但本地电商发达，线上比价方便。",
    tip: "线下适合试穿与买高端；基础款可善用本地电商与直播渠道比价。",
    areas: ["湖滨银泰 in77", "杭州大厦", "万象城"],
  },
  {
    id: "chengdu",
    name: "成都",
    province: "四川",
    en: "CHENGDU",
    factors: { entry: 1.0, mid: 1.01, premium: 1.03, luxury: 1.03 },
    tagline: "西南高端零售中心",
    note: "太古里、IFS 与 SKP 聚集高端与奢侈品牌，高端档略高于全国基准；大众档与基准基本持平。",
    tip: "大众档价格友好，高端与奢侈款货全但折扣少，季末活动更值得等。",
    areas: ["春熙路 · 太古里", "IFS 国际金融中心", "成都 SKP"],
  },
  {
    id: "wuhan",
    name: "武汉",
    province: "湖北",
    en: "WUHAN",
    factors: { entry: 0.97, mid: 0.98, premium: 0.99, luxury: 1.0 },
    tagline: "中部核心，中端竞争充分",
    note: "武商 MALL 与江汉路覆盖完整，中端品牌竞争充分，整体略低于全国基准；奢侈档接近基准。",
    tip: "中端与入门档适合本地入手；奢侈款可对比长沙、上海或线上。",
    areas: ["武商 MALL", "江汉路步行街", "楚河汉街"],
  },
  {
    id: "changsha",
    name: "长沙",
    province: "湖南",
    en: "CHANGSHA",
    factors: { entry: 0.96, mid: 0.97, premium: 0.98, luxury: 0.99 },
    tagline: "中端竞争激烈，价格友好",
    note: "五一商圈与 IFS 带动高端消费，但中端与入门品牌竞争激烈、促销频繁，整体略低于全国基准。",
    tip: "入门与中端适合本地比价入手；高端款可关注 IFS 活动。",
    areas: ["五一商圈", "长沙 IFS", "德思勤城市广场"],
  },
];

export const CITY_MAP: Record<CityId, City> = Object.fromEntries(
  CITIES.map((city) => [city.id, city]),
) as Record<CityId, City>;

export const DEFAULT_CITY_ID: CityId = "dongguan";

export const TIER_IDS: TierId[] = ["entry", "mid", "premium", "luxury"];

/** Mean factor across all tiers, rounded to two decimals. */
export function getCityAverageFactor(city: City): number {
  const sum = TIER_IDS.reduce((acc, tier) => acc + city.factors[tier], 0);
  return Math.round((sum / TIER_IDS.length) * 100) / 100;
}

import type { TownMeta } from "./types";

/** Order in which towns are shown in grouped lists. */
export const TOWN_ORDER: string[] = [
  "虎门镇",
  "大朗镇",
  "厚街镇",
  "东城街道",
  "南城街道",
  "长安镇",
  "松山湖",
  "万江街道",
  "滨海湾新区",
  "常平镇",
  "樟木头镇",
  "桥头镇",
  "清溪镇",
  "塘厦镇",
  "凤岗镇",
  "大岭山镇",
  "莞城街道",
  "寮步镇",
  "石龙镇",
  "黄江镇",
  "麻涌镇",
];

export const TOWN_META: Record<string, TownMeta> = {
  "虎门镇": {
    name: "虎门镇",
    title: "中国服装名镇",
    intro:
      "以纯、松鹰、依米奴、新虎威都在这里起家；银龙路的富民时装城与虎门大道的黄河时装城构成虎门服装商圈，批发与品牌零售并行。",
  },
  大朗镇: {
    name: "大朗镇",
    title: "中国羊毛衫名镇",
    intro:
      "毛织产业大镇，大朗毛织贸易中心是毛衫采购的地标；美景中路一带则集中了利郎、九牧王、波司登、阿迪达斯等品牌门店。",
  },
  厚街镇: {
    name: "厚街镇",
    title: "鞋业与商务男装街区",
    intro:
      "康乐南路一带聚集海澜之家、利郎、九牧王、劲霸等商务男装门店，厚街万达广场内还有安踏等运动门店。",
  },
  东城街道: {
    name: "东城街道",
    title: "中心城区商业带",
    intro:
      "民盈·国贸城、东城万达广场、星河城串起中心城区的零售动线，JACK&JONES、雅戈尔、FILA、ZARA、优衣库等都在这里有门店。",
  },
  南城街道: {
    name: "南城街道",
    title: "鸿福路—宏伟路商圈",
    intro:
      "汇一城、时代城广场与旺南奥特莱斯集中了优衣库、GAP、斯凯奇、耐克、阿迪达斯、七匹狼、罗蒙等门店。",
  },
  长安镇: {
    name: "长安镇",
    title: "制造业重镇的商场男装",
    intro:
      "长安万达广场、长安万科广场与天虹商场内可逛到优衣库、361°、卡宾、罗蒙，镇内另有柒牌与以纯门店。",
  },
  松山湖: {
    name: "松山湖",
    title: "新城商业中心",
    intro:
      "松山湖万象汇是片区男装最集中的商场，GXG、雅戈尔、迪桑特、URBAN REVIVO 都在场内。",
  },
  万江街道: {
    name: "万江街道",
    title: "奥莱折扣线",
    intro:
      "龙湾奥特莱斯适合找 GXG、森马等品牌的过季与折扣款。",
  },
  滨海湾新区: {
    name: "滨海湾新区",
    title: "滨海湾新兴商业",
    intro:
      "滨海湾东湾大道一带的滨海广场（万象滨海购物村）可逛到 FILA、迪桑特与 URBAN REVIVO。",
  },
  常平镇: {
    name: "常平镇",
    title: "东部商贸重镇",
    intro:
      "翔龙广场内有 MUJI 无印良品，常朗路有波司登，金美路有特步。",
  },
  樟木头镇: {
    name: "樟木头镇",
    title: "临深镇街",
    intro: "天和 city 内有柒牌男装专店。",
  },
  桥头镇: {
    name: "桥头镇",
    title: "东部镇街",
    intro: "宏达四街与桥光大道交汇处有劲霸男装门店。",
  },
  清溪镇: {
    name: "清溪镇",
    title: "临深镇街",
    intro: "香芒东路与清凤路一带可找到森马与劲霸男装门店。",
  },
  塘厦镇: {
    name: "塘厦镇",
    title: "临深镇街",
    intro: "花园街一带有海澜之家，塘兴大道与塘龙中路交汇处附近有安踏。",
  },
  凤岗镇: {
    name: "凤岗镇",
    title: "临深镇街",
    intro: "永盛大街一带有特步门店。",
  },
  大岭山镇: {
    name: "大岭山镇",
    title: "家具与荔枝之乡",
    intro:
      "天和百货、领尚购物中心一带可核实到飞亚达专柜与小米之家门店；家具制造与荔枝是镇域名片。",
  },
  莞城街道: {
    name: "莞城街道",
    title: "老城传统商业区",
    intro: "市桥路一带有奥康皮鞋门店；作为东莞老城区，传统街铺与老字号密集。",
  },
  寮步镇: {
    name: "寮步镇",
    title: "香市与汽车商贸",
    intro:
      "教育路、大坣街与红荔路一带核实到奥康皮鞋与华为体验店；镇内国际汽车城是汽车销售集中地。",
  },
  石龙镇: {
    name: "石龙镇",
    title: "东江历史商埠",
    intro: "绿化中路一带有金利来专卖店；石龙是东江边的历史商埠。",
  },
  黄江镇: {
    name: "黄江镇",
    title: "临深镇街",
    intro: "环城路与黄江大道一带核实到荣耀授权专卖店与金利来专卖店。",
  },
  麻涌镇: {
    name: "麻涌镇",
    title: "水乡片区",
    intro: "古梅路创客坊一带有小米之家专卖店。",
  },
};

/** Town cards in display order (all towns in TOWN_ORDER have metadata). */
export const TOWNS_META_LIST: TownMeta[] = TOWN_ORDER.map(
  (name) => TOWN_META[name],
);

export function getTownMeta(town: string): TownMeta {
  return TOWN_META[town] ?? { name: town, title: "", intro: "" };
}

export function sortTowns(names: Iterable<string>): string[] {
  const set = new Set(names);
  const known = TOWN_ORDER.filter((town) => set.has(town));
  const rest = [...set].filter((town) => !TOWN_ORDER.includes(town)).sort();
  return [...known, ...rest];
}

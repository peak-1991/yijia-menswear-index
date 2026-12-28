import type { ProductDraft } from "../types";
import { offers } from "./shared";

/**
 * 上装：T恤、衬衫、Polo、针织衫、羊绒衫、开衫、卫衣与马甲
 * 报价品牌只保留在东莞有已核实门店的品牌（data/brands.ts 中带 scope 者）；
 * 某档在东莞暂无在售样本时保留空数组，由定价引擎与页面标注「暂无参考」，不引用外地品牌充数。
 */
export const TOPS: ProductDraft[] = [
  {
    id: "t-shirt",
    categoryId: "tops",
    name: "短袖T恤",
    en: "T-SHIRT",
    unit: "件",
    season: "ss",
    blurb: "单价低但消耗快，棉种、克重与织法构成主要价差。",
    drivers: ["棉种（长绒棉 / 海岛棉）", "克重", "织法", "产地"],
    tip: "日常选 220–280g 精梳棉，领口看二本针或三本针。高端档 T恤溢价主要在面料与品牌，而非耐穿度，按穿着场景理性选择。",
    offers: offers(
      [
        ["uniqlo", 59, 149, "U 系列 / Supima 棉 T"],
        ["semir", 49, 129, "新疆棉基础 T"],
      ],
      [
        ["zara", 99, 259, "重磅 / 罗纹 T"],
        ["tommy", 290, 590, "Flag 刺绣棉质 T"],
      ],
      []
    ),
  },
  {
    id: "long-sleeve-tee",
    categoryId: "tops",
    name: "长袖T恤",
    en: "LONG SLEEVE TEE",
    unit: "件",
    season: "mid",
    blurb: "打底或单穿的长袖 T，克重、棉种与领口工艺决定耐穿度与价格。",
    drivers: ["克重（220–300g）", "棉种（精梳 / 长绒）", "领口罗纹工艺", "版型"],
    tip: "单穿选 260g 以上重磅棉，打底选 180–220g 精梳棉；领口二本针以上更不易变形，深色首洗分开。",
    offers: offers(
      [
        ["uniqlo", 79, 199, "Supima 棉长袖 T"],
        ["semir", 59, 159, "纯棉打底长袖 T"],
      ],
      [
        ["champion", 199, 399, "重磅长袖 T"],
        ["tommy", 290, 590, "长袖棉质 T"],
      ],
      []
    ),
  },
  {
    id: "shirt",
    categoryId: "tops",
    name: "商务衬衫",
    en: "DRESS SHIRT",
    unit: "件",
    season: "all",
    blurb: "从通勤免烫到手工那不勒斯，商务衬衫的价格跨度来自面料与工艺。",
    drivers: ["棉种与支数", "免烫工艺", "珠光扣 / 贝母扣", "手工工序"],
    tip: "通勤选 100–140 支双股棉或免烫处理；正式场合看是否贝母扣、领型是否贴合。高端档以上，手工工序与高支面料是主要溢价。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "牛津纺 / 免烫衬衫"],
        ["hla", 159, 299, "免烫商务衬衫"],
        ["semir", 99, 259, "通勤免烫衬衫"],
      ],
      [
        ["youngor", 299, 699, "DP 免烫衬衫"],
      ],
      []
    ),
  },
  {
    id: "casual-shirt",
    categoryId: "tops",
    name: "休闲衬衫",
    en: "CASUAL SHIRT",
    unit: "件",
    season: "mid",
    blurb: "牛津纺、法兰绒、亚麻等休闲衬衫，面料与版型是主要价差来源。",
    drivers: ["牛津纺 / 法兰绒 / 亚麻", "克重与织法", "版型（宽松 / 修身）", "水洗工艺"],
    tip: "日常选牛津纺或水洗棉，好打理不易皱；法兰绒与亚麻更有质感但易皱，接受自然褶皱再买。",
    offers: offers(
      [
        ["uniqlo", 99, 249, "牛津纺 / 法兰绒衬衫"],
        ["semir", 79, 199, "格子休闲衬衫"],
        ["hotwind", 99, 229, "休闲长袖衬衫"],
      ],
      [
        ["zara", 199, 399, "水洗棉 / 亚麻衬衫"],
        ["tommy", 490, 990, "牛津纺衬衫"],
        ["lacoste", 590, 1190, "牛津纺衬衫"],
      ],
      []
    ),
  },
  {
    id: "denim-shirt",
    categoryId: "tops",
    name: "牛仔衬衫",
    en: "DENIM SHIRT",
    unit: "件",
    season: "mid",
    blurb: "丹宁衬衫可单穿可外搭，丹宁克重、水洗与品牌决定价格。",
    drivers: ["丹宁克重", "水洗工艺", "赤耳 / 原色", "版型"],
    tip: "选 6–8oz 柔软丹宁更适合单穿；原色丹宁会掉色，内搭浅色需谨慎。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "水洗牛仔衬衫"],
        ["semir", 99, 229, "经典牛仔衬衫"],
      ],
      [
        ["levis", 299, 599, "Barstow 西部牛仔衬衫"],
        ["jackjones", 259, 499, "水洗牛仔衬衫"],
      ],
      []
    ),
  },
  {
    id: "polo",
    categoryId: "tops",
    name: "Polo衫",
    en: "POLO SHIRT",
    unit: "件",
    season: "ss",
    blurb: "翻领针织短袖，棉珠地、丝光棉与版型决定档次。",
    drivers: ["珠地棉 / 丝光棉", "克重", "领型与罗纹", "产地"],
    tip: "日常选 220g 以上珠地棉，领口不易卷边；商务场合可选丝光棉或羊毛混纺。高端档 Polo 的溢价主要在纱线与品牌。",
    offers: offers(
      [
        ["uniqlo", 99, 199, "珠地棉 Polo"],
        ["hla", 129, 299, "商务翻领 Polo"],
      ],
      [
        ["lacoste", 590, 1290, "L.12.12 珠地 Polo"],
        ["tommy", 390, 790, "Flag 刺绣 Polo"],
      ],
      []
    ),
  },
  {
    id: "knitwear",
    categoryId: "tops",
    name: "针织衫",
    en: "KNITWEAR",
    unit: "件",
    season: "aw",
    blurb: "从美丽诺到羊绒，纤维长度与纱线支数决定手感与价格。",
    drivers: ["纤维（美丽诺 / 羊绒）", "纱线支数", "是否纯绒", "织法"],
    tip: "美丽诺羊毛 17.5–19.5 微米已足够舒适；羊绒看是否 100% 山羊绒及克重。混纺会明显拉低价格，也更容易起球。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "美丽诺羊毛 / 羊绒混纺"],
      ],
      [
        ["lacoste", 790, 1490, "棉质 / 羊毛针织衫"],
      ],
      []
    ),
  },
  {
    id: "turtleneck",
    categoryId: "tops",
    name: "高领毛衣",
    en: "TURTLENECK",
    unit: "件",
    season: "aw",
    blurb: "高领与半高领毛衣，纱线（美丽诺 / 羊绒）与织法决定保暖与质感。",
    drivers: ["美丽诺 / 羊绒", "纱支与克重", "领型（高领 / 半高领）", "织法"],
    tip: "半高领更不挑脖子，高领选可翻折双层织法更挺括；美丽诺不扎肤，羊绒更轻暖但需防起球。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "美丽诺羊毛高领毛衣"],
      ],
      [
        ["lacoste", 790, 1490, "羊毛高领针织衫"],
        ["tommy", 590, 1290, "高领羊毛混纺毛衣"],
      ],
      []
    ),
  },
  {
    id: "cashmere-sweater",
    categoryId: "tops",
    name: "羊绒衫",
    en: "CASHMERE SWEATER",
    unit: "件",
    season: "aw",
    blurb: "纯羊绒或高比例羊绒混纺，克重、绒长与产地决定价格。",
    drivers: ["羊绒含量", "克重（g）", "绒长与细度", "产地（内蒙 / 苏格兰 / 意大利）"],
    tip: "看成分标：100% 山羊绒起步价通常在 500 元以上；克重 200–300g 适合单穿，薄款适合叠穿。混纺会明显便宜，也更容易起球。",
    offers: offers(
      [
        ["uniqlo", 499, 799, "100% 羊绒圆领毛衣"],
      ],
      [
        ["lacoste", 990, 1990, "羊绒混纺针织衫"],
        ["tommy", 890, 1890, "羊绒混纺毛衣"],
      ],
      []
    ),
  },
  {
    id: "cardigan",
    categoryId: "tops",
    name: "针织开衫",
    en: "CARDIGAN",
    unit: "件",
    season: "aw",
    blurb: "针织开衫穿脱方便，纱线成分与织法决定垂感与价格。",
    drivers: ["羊毛 / 羊绒含量", "纱线支数", "纽扣与门襟", "织法"],
    tip: "选羊毛 ≥70% 或羊绒混纺；门襟要平整、纽扣牢固。开衫容易越洗越松，平铺晾干能延长寿命。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "美丽诺 / 棉质开衫"],
      ],
      [
        ["lacoste", 890, 1690, "棉质针织开衫"],
      ],
      []
    ),
  },
  {
    id: "hoodie",
    categoryId: "tops",
    name: "卫衣",
    en: "HOODIE",
    unit: "件",
    season: "aw",
    blurb: "从基础棉圈到成衣染色、羊绒混纺，克重与面料是分水岭。",
    drivers: ["克重", "毛圈 / 抓绒", "染色工艺", "面料成分"],
    tip: "选 380g 以上重磅棉或含羊毛 / 羊绒混纺；注意帽型挺括度与罗纹回弹，洗后不易变形比 logo 更重要。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "重磅 / 连帽卫衣"],
        ["semir", 99, 259, "基础连帽卫衣"],
      ],
      [
        ["zara", 199, 399, "重磅连帽卫衣"],
        ["champion", 299, 599, "Reverse Weave 卫衣"],
      ],
      []
    ),
  },
  {
    id: "vest",
    categoryId: "tops",
    name: "马甲",
    en: "KNIT VEST",
    unit: "件",
    season: "aw",
    blurb: "针织马甲叠穿衬衫或 T 恤，纱线与版型是主要价差来源。",
    drivers: ["羊毛 / 棉混纺", "织法", "领型（V 领 / 圆领）", "产地"],
    tip: "V 领更百搭，肩宽要略有余量以便叠穿。入门档棉混纺好打理，高端档羊毛与羊绒混纺更挺括保暖。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "V 领针织马甲"],
      ],
      [
        ["zara", 199, 399, "V 领针织马甲"],
      ],
      []
    ),
  },
];

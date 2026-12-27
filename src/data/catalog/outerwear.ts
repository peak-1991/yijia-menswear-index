import type { ProductDraft } from "../types";
import { offers } from "./shared";

export const OUTERWEAR: ProductDraft[] = [
  {
    id: "down-jacket",
    categoryId: "outerwear",
    name: "羽绒服",
    en: "DOWN JACKET",
    unit: "件",
    season: "aw",
    blurb: "冬季刚需，价格主要由充绒量、绒种、蓬松度与面料科技决定。",
    drivers: ["充绒量", "鹅绒 / 鸭绒", "蓬松度", "面料防钻绒"],
    tip: "先看绒子含量（≥90% 为佳）、充绒量与蓬松度。南方通勤 100–180g 足够，北方或户外再选 200g 以上；高端档的溢价更多来自品牌与设计。",
    offers: offers(
      [
        ["uniqlo", 399, 899, "高级轻型羽绒服"],
        ["gu", 299, 699, "轻量连帽羽绒服"],
        ["hla", 399, 999, "鹅绒 / 鸭绒连帽羽绒服"],
        ["yaya", 299, 899, "加厚连帽羽绒服"],
      ],
      [
        ["bosideng", 899, 2599, "城市轻户外鹅绒羽绒服"],
        ["zara", 699, 1599, "短款 / 绗缝羽绒服"],
        ["gxg", 899, 1999, "鹅绒连帽羽绒服"],
      ],
      [
        ["mammut", 2500, 5500, "Broad Peak / 鹅绒羽绒服"],
        ["descente", 2399, 5999, "滑雪 / 鹅绒羽绒服"],
        ["arcteryx", 4500, 9000, "Thorium / Cerium 羽绒服"],
        ["gofan", 2500, 6000, "黑金系列鹅绒服"],
      ]
    ),
  },
  {
    id: "padded-jacket",
    categoryId: "outerwear",
    name: "棉服",
    en: "PADDED JACKET",
    unit: "件",
    season: "aw",
    blurb: "羽绒的替代选择，填充棉种（3M 新雪丽 / 仿丝棉）与面料决定保暖与价格。",
    drivers: ["填充棉（3M 新雪丽 / 仿丝棉）", "克重与厚度", "面料防风防泼水", "版型"],
    tip: "南方湿冷或想避开羽绒打理，选 3M 新雪丽等高效暖棉即可；重点看是否可机洗、是否跑棉，以及领口和袖口的防风收口。",
    offers: offers(
      [
        ["uniqlo", 299, 599, "PUFFTECH 科技棉服"],
        ["gu", 249, 499, "连帽夹棉外套"],
        ["semir", 199, 499, "加厚连帽棉服"],
        ["snowflying", 399, 899, "夹棉加厚棉衣"],
      ],
      [
        ["bosideng", 699, 1599, "加厚保暖棉服"],
        ["peacebird", 599, 1299, "廓形夹棉棉服"],
        ["jackjones", 599, 1299, "连帽工装棉服"],
        ["gxg", 699, 1399, "立领夹棉外套"],
      ],
      [
        ["patagonia", 1500, 3200, "Isthmus / 保暖棉服"],
        ["barbour", 1800, 3800, "Liddesdale 绗缝棉服"],
        ["stoneisland", 3500, 7000, "成衣染色保暖棉服"],
      ]
    ),
  },
  {
    id: "wool-coat",
    categoryId: "outerwear",
    name: "羊毛大衣",
    en: "WOOL OVERCOAT",
    unit: "件",
    season: "aw",
    blurb: "面料成分与剪裁决定上身质感，高端档常见纯羊绒或高支羊毛。",
    drivers: ["羊毛 / 羊绒含量", "面料克重", "里布工艺", "剪裁"],
    tip: "优先看成分标：羊毛 ≥70% 才有挺括垂感。双面呢更轻更贵，羊绒混纺溢价明显；预算有限时，中端品牌的羊毛混纺已足够体面。",
    offers: offers(
      [
        ["uniqlo", 599, 999, "羊毛混纺切斯特大衣"],
        ["gu", 499, 899, "宽松羊毛混纺大衣"],
        ["hla", 699, 1299, "羊毛混纺中长款大衣"],
      ],
      [
        ["cos", 1990, 3900, "双面羊毛 / 羊毛混纺大衣"],
        ["massimodutti", 1590, 3290, "羊毛单排扣大衣"],
        ["zara", 999, 1999, "羊毛混纺长款大衣"],
      ],
      [
        ["theory", 4000, 8000, "双面羊毛大衣"],
        ["sandro", 4500, 8500, "羊毛混纺廓形大衣"],
        ["ralphlauren", 5000, 10000, "Polo 羊毛大衣"],
      ]
    ),
  },
  {
    id: "trench-coat",
    categoryId: "outerwear",
    name: "风衣",
    en: "TRENCH COAT",
    unit: "件",
    season: "mid",
    blurb: "经典双排扣风衣，面料防泼水、克重与剪裁决定价位。",
    drivers: ["面料（棉 / 聚酯混纺）", "防泼水处理", "里布与衬", "剪裁"],
    tip: "通勤选及膝或过膝长度、带可拆内胆更实穿；棉质嘎巴甸更挺括，聚酯混纺更好打理。高端档以上看肩线、腰带与里布做工。",
    offers: offers(
      [
        ["uniqlo", 399, 899, "双排扣防泼水风衣"],
        ["gu", 299, 699, "宽松长款风衣"],
        ["hla", 399, 899, "商务中长款风衣"],
      ],
      [
        ["zara", 599, 1499, "双排扣长款风衣"],
        ["cos", 1290, 2490, "棉质廓形风衣"],
        ["londonfog", 899, 1899, "经典防雨风衣"],
      ],
      [
        ["theory", 3500, 6500, "羊毛混纺 / 棉质风衣"],
        ["sandro", 3500, 6500, "法式双排扣风衣"],
        ["ralphlauren", 3900, 7900, "棉质嘎巴甸风衣"],
      ]
    ),
  },
  {
    id: "parka",
    categoryId: "outerwear",
    name: "派克大衣",
    en: "PARKA",
    unit: "件",
    season: "aw",
    blurb: "连帽长款防寒外套，填充物、毛领与防水面料决定价格带。",
    drivers: ["填充（羽绒 / 棉）", "防水面料", "毛领", "长度与结构"],
    tip: "北方过冬看充绒量与防风裙；南方选可拆内胆的轻薄款。毛领多为貉子毛或仿毛，真毛溢价明显但需注意保养。",
    offers: offers(
      [
        ["camel", 499, 1199, "加厚连帽派克大衣"],
        ["toread", 599, 1299, "三合一防风派克"],
        ["decathlon", 499, 999, "防寒连帽派克"],
      ],
      [
        ["bosideng", 999, 2599, "极寒鹅绒派克"],
        ["thenorthface", 1599, 2999, "McMurdo 派克大衣"],
        ["columbia", 1299, 2599, "Omni-Heat 派克"],
      ],
      [
        ["mammut", 3500, 6500, "极地羽绒派克"],
        ["arcteryx", 5000, 9500, "Therme / 长款羽绒派克"],
        ["descente", 2999, 5999, "滑雪派克大衣"],
      ]
    ),
  },
  {
    id: "hardshell",
    categoryId: "outerwear",
    name: "冲锋衣",
    en: "HARDSHELL",
    unit: "件",
    season: "mid",
    blurb: "功能面料与压胶工艺拉开差距，专业线溢价集中在防水透气指标。",
    drivers: ["防水指数", "透湿率", "压胶工艺", "品牌专业线"],
    tip: "城市通勤看防水 ≥10,000mm、透湿 ≥8,000g 即可；真户外再追 3L 硬壳与专业线。入门档三合一适合偶尔出游，不必为城市穿着买顶配。",
    offers: offers(
      [
        ["camel", 399, 999, "三合一冲锋衣"],
        ["decathlon", 299, 799, "MH500 防水硬壳"],
        ["toread", 399, 999, "三合一防风防水冲锋衣"],
      ],
      [
        ["thenorthface", 1299, 2499, "DryVent 冲锋衣"],
        ["columbia", 899, 1999, "Omni-Tech 三合一"],
        ["kailas", 1299, 2799, "Mont 系列硬壳"],
      ],
      [
        ["arcteryx", 4500, 9000, "Beta / Zeta 硬壳"],
        ["descente", 2399, 4999, "滑雪硬壳夹克"],
        ["mammut", 2499, 4999, "Nordwand 专业硬壳"],
        ["patagonia", 2999, 5999, "Torrentshell 硬壳"],
      ]
    ),
  },
  {
    id: "leather-jacket",
    categoryId: "outerwear",
    name: "皮夹克",
    en: "LEATHER JACKET",
    unit: "件",
    season: "mid",
    blurb: "入门多为 PU，真皮从高端档才成为主流，皮质与产地是关键。",
    drivers: ["牛皮 / 羊皮", "PU 或真皮", "鞣制工艺", "产地"],
    tip: "先确认材质标注：入门档 PU 只适合造型尝鲜；想穿久，直接看高端档的小羊皮或头层牛皮，并留意里布与拉链五金。",
    offers: offers(
      [
        ["hla", 399, 999, "PU 皮立领夹克"],
        ["semir", 299, 699, "PU 皮机车夹克"],
        ["hotwind", 399, 799, "仿皮短款夹克"],
      ],
      [
        ["zara", 599, 1499, "仿皮 / 猪皮机车夹克"],
        ["jackjones", 799, 1899, "PU 皮飞行员夹克"],
        ["gxg", 899, 1999, "绵羊皮 / 仿皮夹克"],
      ],
      [
        ["allsaints", 2999, 5999, "绵羊皮机车夹克"],
        ["theory", 5000, 9000, "小羊皮极简皮夹克"],
        ["sandro", 4500, 8500, "小羊皮飞行员夹克"],
      ]
    ),
  },
  {
    id: "denim-jacket",
    categoryId: "outerwear",
    name: "牛仔外套",
    en: "DENIM JACKET",
    unit: "件",
    season: "mid",
    blurb: "丹宁夹克的价差来自丹宁产地、克重、水洗工艺与品牌。",
    drivers: ["丹宁克重", "赤耳 / 原色", "水洗与做旧", "产地"],
    tip: "第一件选原色或浅蓝经典版型，肩线略落肩更实穿；赤耳丹宁更挺括，高端档的牛仔外套更多是品牌与做旧工艺溢价。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "原色 / 水洗牛仔夹克"],
        ["gu", 199, 349, "宽松牛仔夹克"],
        ["semir", 149, 329, "水洗牛仔外套"],
      ],
      [
        ["levis", 499, 999, "Trucker 经典牛仔夹克"],
        ["lee", 399, 899, "101 牛仔夹克"],
        ["gstar", 899, 1799, "立体剪裁牛仔夹克"],
        ["jackjones", 399, 799, "水洗牛仔夹克"],
      ],
      [
        ["acne", 2200, 4500, "Denim 牛仔夹克"],
        ["nudie", 1500, 2900, "Billy 牛仔夹克"],
        ["apc", 1500, 2800, "Jean 牛仔夹克"],
      ]
    ),
  },
  {
    id: "bomber-jacket",
    categoryId: "outerwear",
    name: "棒球夹克",
    en: "BOMBER JACKET",
    unit: "件",
    season: "mid",
    blurb: "飞行员夹克与棒球服，面料（尼龙 / 羊毛 / 皮革）与罗纹做工决定档次。",
    drivers: ["面料（尼龙 / 羊毛 / 皮革）", "罗纹与拉链五金", "填充与内里", "版型"],
    tip: "尼龙 MA-1 最经典也最好打理；羊毛棒球服更有质感但需干洗。看袖口与下摆罗纹的回弹，松垮的罗纹最显廉价。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "MA-1 飞行员夹克"],
        ["gu", 199, 349, "短款棒球夹克"],
        ["hla", 299, 599, "立领棒球夹克"],
        ["hotwind", 199, 399, "休闲棒球服"],
      ],
      [
        ["champion", 399, 799, "Reverse Weave 棒球夹克"],
        ["tommy", 690, 1490, "羊毛混纺棒球夹克"],
        ["lacoste", 890, 1690, "运动棒球夹克"],
        ["zara", 299, 599, "飞行员夹克"],
      ],
      [
        ["ami", 1900, 3600, "Ami de Coeur 棒球夹克"],
        ["theory", 2000, 3800, "羊毛飞行员夹克"],
        ["sandro", 2500, 4800, "皮革棒球夹克"],
      ]
    ),
  },
  {
    id: "work-jacket",
    categoryId: "outerwear",
    name: "工装夹克",
    en: "WORK JACKET",
    unit: "件",
    season: "mid",
    blurb: "工装夹克看面料克重（帆布 / 斜纹棉）、五金与品牌工装基因。",
    drivers: ["帆布 / 斜纹棉克重", "五金与铆钉", "版型（直筒 / 短款）", "产地"],
    tip: "选 12oz 以上帆布或厚斜纹棉，越穿越有味道；入门款注意掉色，深色内搭更保险。Carhartt 与 Dickies 是工装夹克的价格锚点。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "帆布工装夹克"],
        ["gu", 199, 349, "多袋工装夹克"],
        ["camel", 249, 499, "户外工装夹克"],
        ["semir", 169, 359, "水洗工装外套"],
      ],
      [
        ["carhartt", 599, 1199, "Detroit / 密歇根工装夹克"],
        ["dickies", 399, 799, "艾森豪威尔工装夹克"],
        ["levis", 499, 999, "帆布工装夹克"],
        ["gstar", 799, 1599, "立体剪裁工装夹克"],
      ],
      [
        ["barbour", 2200, 4500, "Beaufort 油蜡工装夹克"],
        ["stoneisland", 3500, 7000, "成衣染色工装夹克"],
        ["ralphlauren", 1290, 2590, "Polo 帆布工装夹克"],
      ]
    ),
  },
  {
    id: "blazer",
    categoryId: "outerwear",
    name: "西装外套",
    en: "BLAZER",
    unit: "件",
    season: "all",
    blurb: "单西是通勤与正式场合的中间项，面料支数与衬里工艺决定价格。",
    drivers: ["羊毛支数", "衬里工艺", "是否半麻衬", "剪裁"],
    tip: "成衣单西优先选半麻衬或关键部位衬；肩部要贴合，袖长露出 1–1.5cm 衬衫袖口。高端档的 Suitsupply、Theory 是性价比较高的分水岭。",
    offers: offers(
      [
        ["hla", 499, 999, "羊毛混纺单西"],
        ["uniqlo", 599, 999, "舒适羊毛混纺单西"],
        ["semir", 399, 799, "休闲单西"],
      ],
      [
        ["g2000", 899, 1999, "修身商务单西"],
        ["youngor", 1299, 2999, "羊毛商务单西"],
        ["gxg", 799, 1599, "休闲廓形单西"],
      ],
      [
        ["suitsupply", 3500, 7000, "Havana 系列单西"],
        ["theory", 4500, 8000, "弹力羊毛单西"],
        ["brooksbrothers", 3500, 7000, "经典美式单西"],
      ]
    ),
  },
  {
    id: "sherpa-jacket",
    categoryId: "outerwear",
    name: "羊羔毛外套",
    en: "SHERPA JACKET",
    unit: "件",
    season: "aw",
    blurb: "羊羔绒、摇粒绒与皮毛一体，保暖来自绒面，价格差在材质真假与品牌。",
    drivers: ["羊羔绒 / 羊毛 / 皮毛一体", "克重与密度", "是否可机洗", "版型"],
    tip: "日常选摇粒绒或仿羊羔绒，轻便好打理；皮毛一体（Shearling）保暖最好但价格高、需专业护理，注意区分真皮与仿皮。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "摇粒绒 / 仿羊羔绒外套"],
        ["gu", 199, 349, "羊羔绒夹克"],
        ["hotwind", 299, 599, "仿羊羔毛外套"],
        ["semir", 199, 399, "加厚羊羔绒外套"],
      ],
      [
        ["ugg", 990, 1990, "羊羔毛外套 / 马甲"],
        ["zara", 399, 799, "仿羊羔毛廓形外套"],
        ["peacebird", 499, 999, "羊羔绒外套"],
        ["thenorthface", 899, 1799, "Osito 抓绒外套"],
      ],
      [
        ["allsaints", 2500, 4800, "羊羔毛飞行夹克"],
        ["ralphlauren", 2500, 5500, "Polo 羊羔毛外套"],
        ["sandro", 2500, 4800, "仿羊羔毛外套"],
      ]
    ),
  },
  {
    id: "down-vest",
    categoryId: "outerwear",
    name: "羽绒马甲",
    en: "DOWN VEST",
    unit: "件",
    season: "aw",
    blurb: "羽绒马甲是叠穿利器，充绒量与面料决定保暖，价格从百元到万元不等。",
    drivers: ["充绒量与蓬松度", "鹅绒 / 鸭绒", "外层面料", "是否可收纳"],
    tip: "马甲看充绒量 60–120g 即可；通勤选轻薄可收纳款，户外选防泼水面料。高端档马甲溢价在品牌与设计，保暖差距有限。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "高级轻型羽绒马甲"],
        ["gu", 199, 349, "连帽羽绒马甲"],
        ["yaya", 199, 499, "加厚羽绒马甲"],
        ["snowflying", 299, 599, "立领羽绒马甲"],
      ],
      [
        ["bosideng", 499, 1099, "轻薄羽绒马甲"],
        ["thenorthface", 899, 1699, "Nuptse 羽绒马甲"],
        ["columbia", 599, 1199, "Omni-Heat 羽绒马甲"],
        ["gxg", 499, 999, "商务羽绒马甲"],
      ],
      [
        ["mammut", 1500, 3200, "鹅绒羽绒马甲"],
        ["stoneisland", 2500, 5000, "成衣染色羽绒马甲"],
        ["barbour", 1500, 3200, "绗缝羽绒马甲"],
        ["descente", 1299, 2799, "鹅绒羽绒马甲"],
      ]
    ),
  },
  {
    id: "sun-jacket",
    categoryId: "outerwear",
    name: "防晒衣",
    en: "SUN JACKET",
    unit: "件",
    season: "ss",
    blurb: "防晒衣看 UPF 值、凉感面料与透气性，夏季刚需，价格跨度从百元到数千元。",
    drivers: ["UPF 防晒指数", "凉感 / 透气面料", "重量与收纳", "版型与颜色"],
    tip: "认准 UPF50+ 与 UVA 透过率 <5%；通勤选轻薄凉感款，户外选带帽檐与面罩的全防护款。高价款的溢价多在剪裁与品牌。",
    offers: offers(
      [
        ["decathlon", 99, 249, "UPF50+ 防晒皮肤衣"],
        ["uniqlo", 149, 299, "AIRism 防晒连帽外套"],
        ["camel", 99, 259, "冰丝防晒衣"],
        ["anta", 129, 299, "凉感防晒外套"],
      ],
      [
        ["beneunder", 159, 399, "冰丝防晒衣 / 披肩"],
        ["pelliot", 199, 459, "UPF50+ 防晒皮肤衣"],
        ["thenorthface", 499, 999, "FlashDry 防晒外套"],
        ["columbia", 399, 799, "防晒连帽外套"],
      ],
      [
        ["arcteryx", 1800, 3600, "Cormac 防晒连帽衣"],
        ["lululemon", 790, 1580, "防晒连帽外套"],
        ["kolonsport", 890, 1690, "防晒皮肤衣"],
        ["descente", 990, 1990, "凉感防晒外套"],
      ]
    ),
  },
];

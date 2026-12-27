import type { ProductDraft } from "../types";
import { offers } from "./shared";

export const BOTTOMS: ProductDraft[] = [
  {
    id: "jeans",
    categoryId: "bottoms",
    name: "牛仔裤",
    en: "JEANS",
    unit: "条",
    season: "all",
    blurb: "丹宁产地、赤耳面料与水洗工艺拉开价差，高端档更多是品牌溢价。",
    drivers: ["丹宁产地", "赤耳 / 非赤耳", "水洗工艺", "版型"],
    tip: "入门选修身或直筒弹力款；中端看赤耳丹宁与日本 / 意大利面料；高端档溢价在品牌与特殊水洗，耐穿度未必成比例提升。",
    offers: offers(
      [
        ["uniqlo", 199, 399, "赤耳 / 弹力修身牛仔裤"],
        ["gu", 149, 299, "直筒 / 阔腿牛仔裤"],
        ["semir", 99, 259, "弹力牛仔裤"],
      ],
      [
        ["levis", 499, 999, "501 / 511 经典牛仔裤"],
        ["lee", 399, 899, "101 / 修身牛仔裤"],
        ["gstar", 899, 1699, "3D 丹宁牛仔裤"],
      ],
      [
        ["acne", 2000, 4000, "1997 / 直筒牛仔裤"],
        ["apc", 1500, 2800, "Petit New Standard"],
        ["nudie", 1200, 2200, "Lean Dean 有机丹宁"],
      ]
    ),
  },
  {
    id: "chinos",
    categoryId: "bottoms",
    name: "休闲裤",
    en: "CHINOS",
    unit: "条",
    season: "all",
    blurb: "卡其裤是通勤万金油，面料克重与版型决定质感。",
    drivers: ["棉质与克重", "弹力纤维", "版型", "产地"],
    tip: "选 280–340g 斜纹棉，微弹更实穿；裤脚九分或 No-break 更利落，避免堆在鞋面。高端档的意大利产休闲裤胜在面料与垂感。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "Smart 九分裤 / 弹力卡其裤"],
        ["hla", 159, 359, "弹力休闲裤"],
        ["gu", 149, 299, "直筒卡其裤"],
      ],
      [
        ["dockers", 399, 799, "Alpha 卡其裤"],
        ["massimodutti", 399, 799, "修身休闲裤"],
        ["joeone", 399, 899, "弹力休闲裤"],
      ],
      [
        ["theory", 1500, 2800, "Zaine 弹力休闲裤"],
        ["ralphlauren", 1290, 2500, "Polo 斜纹卡其裤"],
        ["incotex", 2500, 5000, "意大利修身休闲裤"],
      ]
    ),
  },
  {
    id: "dress-trousers",
    categoryId: "bottoms",
    name: "西裤",
    en: "DRESS TROUSERS",
    unit: "条",
    season: "all",
    blurb: "面料支数、垂坠感与腰头工艺决定西裤档次。",
    drivers: ["羊毛支数", "面料垂坠感", "腰头 / 裤线工艺", "是否半麻衬"],
    tip: "通勤选羊毛混纺免烫款；正装选高支羊毛并做一次裤长修改，垂坠感比品牌更重要。高端档以上留意是否带调节袢与手工裤线。",
    offers: offers(
      [
        ["hla", 199, 399, "免烫西裤"],
        ["semir", 159, 359, "通勤直筒西裤"],
        ["uniqlo", 199, 399, "Smart 羊毛混纺西裤"],
      ],
      [
        ["joeone", 399, 899, "羊毛混纺西裤"],
        ["youngor", 499, 999, "免烫羊毛西裤"],
        ["g2000", 499, 999, "修身商务西裤"],
      ],
      [
        ["suitsupply", 1200, 2500, "Brescia 羊毛西裤"],
        ["theory", 1500, 2800, "弹力羊毛西裤"],
        ["brooksbrothers", 1200, 2500, "经典羊毛西裤"],
      ]
    ),
  },
  {
    id: "cargo-pants",
    categoryId: "bottoms",
    name: "工装裤",
    en: "CARGO PANTS",
    unit: "条",
    season: "all",
    blurb: "多口袋工装裤，面料克重、版型与品牌风格决定价差。",
    drivers: ["棉 / 尼龙混纺", "克重", "口袋结构", "版型"],
    tip: "日常选直筒或微锥版型、6–8 个口袋即可；尼龙混纺更轻便速干，重磅棉更有型。高端档的机能面料与立体剪裁溢价明显。",
    offers: offers(
      [
        ["hla", 199, 399, "直筒多袋工装裤"],
        ["semir", 169, 359, "束脚工装裤"],
        ["camel", 199, 399, "户外工装裤"],
      ],
      [
        ["carhartt", 499, 999, "工装直筒裤"],
        ["gstar", 599, 1290, "立体剪裁工装裤"],
        ["jackjones", 399, 799, "束脚工装裤"],
        ["dickies", 299, 699, "874 工装裤"],
      ],
      [
        ["stoneisland", 2200, 4500, "成衣染色工装裤"],
        ["ralphlauren", 1290, 2590, "Polo 棉质工装裤"],
        ["incotex", 2200, 4500, "意大利产工装裤"],
      ]
    ),
  },
  {
    id: "joggers",
    categoryId: "bottoms",
    name: "束脚裤",
    en: "JOGGERS",
    unit: "条",
    season: "all",
    blurb: "束脚或收口运动裤，面料科技与品牌运动线决定价格。",
    drivers: ["棉 / 聚酯混纺", "克重与抓绒", "束脚罗纹", "品牌运动线"],
    tip: "通勤选重磅棉或羊毛混纺束脚裤；运动时看速干与弹力。高端档的机能面料与立体剪裁更挺括，不易起球。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "束脚运动裤 / 卫裤"],
        ["gu", 129, 249, "宽松束脚裤"],
        ["decathlon", 99, 249, "基础训练长裤"],
      ],
      [
        ["nike", 299, 699, "Club / Tech Fleece 束脚裤"],
        ["adidas", 299, 699, "Essentials 束脚裤"],
        ["champion", 299, 599, "Reverse Weave 卫裤"],
      ],
      [
        ["lululemon", 750, 1500, "ABC / 训练束脚裤"],
        ["ralphlauren", 890, 1890, "Polo 抓绒束脚裤"],
        ["stoneisland", 1800, 3500, "成衣染色束脚裤"],
      ]
    ),
  },
  {
    id: "track-pants",
    categoryId: "bottoms",
    name: "运动裤",
    en: "TRACK PANTS",
    unit: "条",
    season: "all",
    blurb: "直筒或阔腿运动长裤，面料科技与品牌运动线决定价格。",
    drivers: ["棉 / 聚酯混纺", "速干与弹力", "侧条纹 / 版型", "品牌运动线"],
    tip: "日常通勤选重磅棉或针织直筒款，运动选速干弹力面料；侧条纹款更复古，注意裤长不要堆在鞋面。",
    offers: offers(
      [
        ["anta", 129, 299, "针织直筒运动裤"],
        ["lining", 129, 299, "速干运动长裤"],
        ["xtep", 99, 249, "针织运动裤"],
        ["decathlon", 79, 199, "基础训练长裤"],
      ],
      [
        ["nike", 299, 699, "Dri-FIT 运动长裤"],
        ["adidas", 299, 699, "三条纹运动长裤"],
        ["puma", 299, 699, "T7 运动长裤"],
        ["underarmour", 299, 699, "训练运动长裤"],
      ],
      [
        ["lululemon", 750, 1500, "ABC / 训练长裤"],
        ["onrunning", 790, 1490, "运动长裤"],
        ["descente", 990, 1990, "针织运动长裤"],
      ]
    ),
  },
  {
    id: "shorts",
    categoryId: "bottoms",
    name: "休闲短裤",
    en: "SHORTS",
    unit: "条",
    season: "ss",
    blurb: "夏季短裤，面料（棉 / 尼龙）与长度版型决定档次。",
    drivers: ["棉 / 尼龙面料", "长度与版型", "里布与口袋", "品牌"],
    tip: "膝上 3–5cm 最百搭；通勤选挺括斜纹棉或尼龙，运动选速干弹力面料。高端档的意大利面料与剪裁更利落。",
    offers: offers(
      [
        ["uniqlo", 99, 199, "棉质 / 速干短裤"],
        ["gu", 99, 199, "工装短裤"],
        ["semir", 79, 169, "休闲五分裤"],
      ],
      [
        ["zara", 199, 399, "亚麻 / 棉质短裤"],
        ["levis", 299, 599, "501 丹宁短裤"],
        ["lacoste", 390, 790, "珠地棉短裤"],
      ],
      [
        ["ralphlauren", 690, 1490, "Polo 棉质短裤"],
        ["incotex", 1200, 2500, "意大利产短裤"],
        ["theory", 900, 1800, "尼龙通勤短裤"],
      ]
    ),
  },
  {
    id: "board-shorts",
    categoryId: "bottoms",
    name: "沙滩裤",
    en: "BOARD SHORTS",
    unit: "条",
    season: "ss",
    blurb: "沙滩裤看速干面料、内衬与印花设计，夏季度假刚需。",
    drivers: ["速干面料", "内衬与抽绳", "印花设计", "长度"],
    tip: "选带网纱内衬、速干四面弹的款式；膝上 5cm 左右最利落，印花款上半身尽量素色。",
    offers: offers(
      [
        ["decathlon", 59, 149, "速干沙滩短裤"],
        ["gu", 79, 169, "印花沙滩裤"],
        ["hotwind", 79, 199, "速干沙滩裤"],
        ["camel", 69, 159, "户外速干短裤"],
      ],
      [
        ["speedo", 199, 459, "速干沙滩裤"],
        ["lacoste", 390, 790, "印花沙滩裤"],
        ["tommy", 390, 790, "Flag 印花沙滩裤"],
        ["zara", 129, 299, "印花沙滩裤"],
      ],
      [
        ["ralphlauren", 690, 1490, "Polo 印花沙滩裤"],
        ["sandro", 990, 1900, "印花沙滩裤"],
        ["theory", 900, 1800, "速干沙滩短裤"],
      ]
    ),
  },
  {
    id: "corduroy-pants",
    categoryId: "bottoms",
    name: "灯芯绒裤",
    en: "CORDUROY PANTS",
    unit: "条",
    season: "aw",
    blurb: "灯芯绒裤看绒条宽度（坑条）、棉质与版型，复古质感强。",
    drivers: ["绒条宽度（8–16 坑）", "棉 / 羊毛混纺", "版型（直筒 / 阔腿）", "克重"],
    tip: "粗坑条更复古、细坑条更斯文；选含少量弹力的棉质灯芯绒更舒适，深色更显瘦也更好搭配。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "灯芯绒直筒裤"],
        ["gu", 129, 249, "灯芯绒阔腿裤"],
        ["semir", 99, 229, "灯芯绒休闲裤"],
      ],
      [
        ["massimodutti", 399, 799, "灯芯绒直筒裤"],
        ["dockers", 299, 599, "灯芯绒休闲裤"],
        ["levis", 299, 599, "灯芯绒 501 裤型"],
        ["cos", 490, 990, "灯芯绒阔腿裤"],
      ],
      [
        ["incotex", 2200, 4500, "意大利灯芯绒休闲裤"],
        ["theory", 1200, 2500, "灯芯绒直筒裤"],
        ["ralphlauren", 1290, 2590, "Polo 灯芯绒裤"],
      ]
    ),
  },
  {
    id: "fleece-pants",
    categoryId: "bottoms",
    name: "加绒裤",
    en: "FLEECE PANTS",
    unit: "条",
    season: "aw",
    blurb: "加绒休闲裤与保暖长裤，内里绒种与克重决定保暖与价格。",
    drivers: ["内里绒（抓绒 / 摇粒绒 / 羊羔绒）", "克重", "面料弹力", "版型"],
    tip: "南方过冬一条加绒直筒裤足够；看内里是否掉绒、裤脚是否收口防风。加绒款建议买大一号，避免坐下紧绷。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "加绒保暖长裤"],
        ["hla", 159, 359, "加绒商务休闲裤"],
        ["semir", 99, 259, "加绒直筒休闲裤"],
        ["yanxuan", 129, 299, "加绒休闲裤"],
      ],
      [
        ["joeone", 299, 699, "加绒羊毛休闲裤"],
        ["dockers", 299, 699, "加绒卡其裤"],
        ["jackjones", 299, 599, "加绒束脚裤"],
        ["peacebird", 299, 699, "加绒直筒裤"],
      ],
      [
        ["theory", 1200, 2500, "加绒羊毛长裤"],
        ["ralphlauren", 1290, 2590, "Polo 抓绒长裤"],
        ["incotex", 2200, 4500, "意大利加绒休闲裤"],
      ]
    ),
  },
  {
    id: "hardshell-pants",
    categoryId: "bottoms",
    name: "冲锋裤",
    en: "HARDSHELL PANTS",
    unit: "条",
    season: "mid",
    blurb: "冲锋裤看防水透气指标、压胶与耐磨面料，是户外刚需。",
    drivers: ["防水指数", "透湿率", "耐磨面料（Cordura 等）", "压胶与裤脚设计"],
    tip: "城市通勤选 2.5L 轻量防水裤即可；真户外看 3L 硬壳、侧拉链与雪裙。日常穿可选可拆卸或修身版型，避免过于宽大。",
    offers: offers(
      [
        ["camel", 199, 499, "三合一防风防水冲锋裤"],
        ["decathlon", 149, 399, "MH500 防水徒步裤"],
        ["toread", 199, 499, "防风防水冲锋裤"],
      ],
      [
        ["thenorthface", 599, 1199, "DryVent 防水冲锋裤"],
        ["columbia", 499, 999, "Omni-Tech 冲锋裤"],
        ["kailas", 599, 1290, "Mont 系列硬壳裤"],
        ["pelliot", 399, 899, "防水冲锋裤"],
      ],
      [
        ["arcteryx", 2500, 5000, "Beta / Gamma 硬壳裤"],
        ["mammut", 1800, 3600, "Nordwand 硬壳裤"],
        ["patagonia", 1500, 3000, "Torrentshell 防水裤"],
        ["descente", 1299, 2799, "滑雪冲锋裤"],
      ]
    ),
  },
  {
    id: "quick-dry-pants",
    categoryId: "bottoms",
    name: "速干裤",
    en: "QUICK-DRY PANTS",
    unit: "条",
    season: "all",
    blurb: "速干裤看面料（尼龙 / 聚酯）、弹力与轻量程度，适合通勤与轻户外。",
    drivers: ["速干面料（尼龙 / 聚酯）", "四面弹力", "重量与收纳", "防泼水"],
    tip: "选四面弹、带 DWR 防泼水的尼龙面料；通勤选修身直筒或束脚款，户外选带膝褶与拉链口袋的款式。",
    offers: offers(
      [
        ["decathlon", 99, 249, "速干徒步长裤"],
        ["camel", 129, 299, "户外速干裤"],
        ["toread", 149, 349, "轻量速干长裤"],
        ["anta", 129, 299, "速干运动长裤"],
      ],
      [
        ["thenorthface", 399, 899, "FlashDry 速干裤"],
        ["columbia", 299, 699, "Silver Ridge 速干裤"],
        ["kailas", 399, 899, "轻量速干裤"],
        ["underarmour", 299, 599, "训练速干裤"],
      ],
      [
        ["arcteryx", 1500, 3200, "Gamma 速干软壳裤"],
        ["mammut", 1200, 2400, "速干软壳裤"],
        ["patagonia", 990, 1990, "Quandary 速干裤"],
        ["lululemon", 750, 1500, "ABC 速干长裤"],
      ]
    ),
  },
  {
    id: "down-pants",
    categoryId: "bottoms",
    name: "羽绒裤",
    en: "DOWN PANTS",
    unit: "条",
    season: "aw",
    blurb: "羽绒裤是北方与户外御寒装备，充绒量与面料决定保暖与价格。",
    drivers: ["充绒量与蓬松度", "鹅绒 / 鸭绒", "外层面料防风防水", "版型"],
    tip: "日常通勤选修身直筒羽绒裤，避免臃肿；户外选带侧拉链与耐磨裤脚的款式。南方湿冷可选轻薄内胆款。",
    offers: offers(
      [
        ["yaya", 199, 499, "加厚羽绒裤"],
        ["yaloo", 199, 499, "高腰保暖羽绒裤"],
        ["snowflying", 299, 599, "户外羽绒裤"],
        ["qianrengang", 199, 499, "加厚羽绒棉裤"],
      ],
      [
        ["bosideng", 499, 1099, "修身羽绒裤"],
        ["thenorthface", 899, 1699, "羽绒保暖裤"],
        ["columbia", 599, 1199, "Omni-Heat 羽绒裤"],
      ],
      [
        ["mammut", 1500, 3200, "鹅绒羽绒裤"],
        ["arcteryx", 2200, 4500, "羽绒保暖裤"],
        ["descente", 1299, 2799, "滑雪羽绒裤"],
      ]
    ),
  },
];

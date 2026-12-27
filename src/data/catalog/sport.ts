import type { ProductDraft } from "../types";
import { offers } from "./shared";

export const SPORT: ProductDraft[] = [
  {
    id: "quick-dry-tee",
    categoryId: "sport",
    name: "速干T恤",
    en: "QUICK-DRY TEE",
    unit: "件",
    season: "ss",
    blurb: "速干 T 恤看面料科技（吸湿速干 / 凉感）、克重与抗菌处理，运动通勤两用。",
    drivers: ["速干面料（聚酯 / 尼龙）", "克重与网眼", "抗菌防臭", "版型"],
    tip: "跑步选轻薄网眼款，健身选修身弹力款；看是否标注吸湿速干等级与抗菌处理，深色更耐脏。",
    offers: offers(
      [
        ["decathlon", 39, 129, "速干跑步 T 恤"],
        ["anta", 79, 199, "速干训练短袖"],
        ["lining", 79, 199, "速干运动短袖"],
        ["xtep", 69, 169, "冰丝速干 T 恤"],
      ],
      [
        ["nike", 149, 399, "Dri-FIT 速干短袖"],
        ["adidas", 149, 399, "AEROREADY 速干短袖"],
        ["underarmour", 199, 449, "Tech 速干短袖"],
        ["puma", 129, 349, "dryCELL 速干短袖"],
      ],
      [
        ["arcteryx", 590, 1190, "Cormac 速干短袖"],
        ["lululemon", 390, 890, "Metal Vent Tech 速干短袖"],
        ["onrunning", 450, 890, "Performance 速干短袖"],
        ["patagonia", 299, 599, "Capilene 速干短袖"],
      ]
    ),
  },
  {
    id: "running-shoes",
    categoryId: "sport",
    name: "跑步鞋",
    en: "RUNNING SHOES",
    unit: "双",
    season: "all",
    blurb: "跑鞋看中底缓震科技、鞋面透气与重量，碳板竞速与日常慢跑价位差异大。",
    drivers: ["中底缓震科技", "鞋面与重量", "是否碳板", "楦型与支撑"],
    tip: "日常慢跑选缓震训练鞋，比赛再上碳板竞速款；大体重或扁平足选支撑系。跑鞋有寿命（约 600–800km），别只看品牌。",
    offers: offers(
      [
        ["anta", 199, 499, "缓震慢跑鞋"],
        ["lining", 199, 499, "赤兔 / 超轻跑鞋"],
        ["xtep", 199, 499, "动力巢缓震跑鞋"],
        ["361", 169, 459, "国际线缓震跑鞋"],
      ],
      [
        ["nike", 499, 1299, "Pegasus / Vomero 跑鞋"],
        ["adidas", 499, 1299, "Adizero / Ultraboost"],
        ["asics", 590, 1390, "GEL-Kayano / Cumulus"],
        ["newbalance", 599, 1290, "1080 / Rebel"],
      ],
      [
        ["hoka", 990, 1990, "Clifton / Bondi 缓震跑鞋"],
        ["onrunning", 1090, 1990, "Cloudmonster / Cloudflow"],
        ["salomon", 1290, 2490, "S/LAB / Sense Ride 越野跑鞋"],
      ]
    ),
  },
  {
    id: "basketball-shoes",
    categoryId: "sport",
    name: "篮球鞋",
    en: "BASKETBALL SHOES",
    unit: "双",
    season: "all",
    blurb: "篮球鞋看中底缓震、支撑抗扭与鞋面包裹，签名鞋与团队款价差明显。",
    drivers: ["中底缓震与抗扭", "鞋面包裹与支撑", "是否签名鞋", "外场耐磨"],
    tip: "实战选适合脚型与打法的团队款即可，不必盲目追签名鞋；外场选耐磨橡胶大底，内场选抓地细纹。",
    offers: offers(
      [
        ["anta", 199, 599, "狂潮 / 团队篮球鞋"],
        ["lining", 249, 699, "音速 / 全城篮球鞋"],
        ["peak", 199, 599, "态极篮球鞋"],
        ["361", 199, 599, "AG 系列篮球鞋"],
      ],
      [
        ["nike", 499, 1299, "LeBron / KD / 团队款"],
        ["adidas", 499, 1299, "Harden / D.O.N. 系列"],
        ["underarmour", 499, 1099, "Curry 系列"],
        ["puma", 499, 1099, "MB 系列篮球鞋"],
      ],
      [
        ["jordan", 1099, 2499, "Air Jordan 正代"],
        ["wade", 1099, 2299, "韦德之道系列"],
        ["antakt", 899, 1599, "KT 系列篮球鞋"],
      ]
    ),
  },
  {
    id: "fleece-jacket",
    categoryId: "sport",
    name: "抓绒衣",
    en: "FLEECE JACKET",
    unit: "件",
    season: "aw",
    blurb: "抓绒衣看绒面（摇粒绒 / 格子绒 / 长毛绒）、克重与品牌户外线，保暖又轻便。",
    drivers: ["抓绒类型（摇粒绒 / 格子绒）", "克重（100–300g）", "是否防泼水", "品牌"],
    tip: "内搭选 100–200g 细绒，中间层选 200g 以上格子绒；Patagonia 与 Polartec 面料是品质标杆。",
    offers: offers(
      [
        ["decathlon", 79, 249, "摇粒绒立领抓绒衣"],
        ["camel", 99, 299, "加厚抓绒外套"],
        ["toread", 129, 349, "抓绒保暖外套"],
        ["uniqlo", 99, 249, "摇粒绒拉链外套"],
      ],
      [
        ["thenorthface", 399, 899, "100 Glacier 抓绒衣"],
        ["columbia", 299, 699, "Steens Mountain 抓绒衣"],
        ["kailas", 399, 899, "Polartec 抓绒衣"],
        ["pelliot", 299, 699, "摇粒绒抓绒衣"],
      ],
      [
        ["patagonia", 790, 1690, "Better Sweater / Synchilla"],
        ["arcteryx", 1200, 2400, "Delta / Kyanite 抓绒衣"],
        ["mammut", 890, 1890, "Aconcagua 抓绒衣"],
        ["kolonsport", 690, 1490, "抓绒外套"],
      ]
    ),
  },
  {
    id: "softshell-jacket",
    categoryId: "sport",
    name: "软壳衣",
    en: "SOFTSHELL JACKET",
    unit: "件",
    season: "mid",
    blurb: "软壳衣兼顾防风、防泼水与弹力透气，是春秋户外与通勤的中间层。",
    drivers: ["防风防泼水面料", "弹力与透气", "内里抓绒", "版型与剪裁"],
    tip: "通勤选简洁无 logo 的轻量软壳，户外选带腋下拉链与风帽的款式。软壳不防水，暴雨仍需硬壳。",
    offers: offers(
      [
        ["camel", 199, 499, "防风软壳外套"],
        ["toread", 249, 599, "弹力软壳夹克"],
        ["decathlon", 199, 499, "防风软壳夹克"],
      ],
      [
        ["thenorthface", 599, 1299, "Apex 软壳夹克"],
        ["columbia", 499, 999, "软壳防风夹克"],
        ["kailas", 599, 1290, "M8 软壳衣"],
        ["pelliot", 499, 999, "防风软壳外套"],
      ],
      [
        ["arcteryx", 1800, 3600, "Gamma 软壳夹克"],
        ["mammut", 1500, 2900, "Ultimate 软壳"],
        ["patagonia", 1200, 2400, "Adze / R1 软壳"],
        ["descente", 1299, 2799, "软壳训练夹克"],
      ]
    ),
  },
  {
    id: "ski-jacket",
    categoryId: "sport",
    name: "滑雪服",
    en: "SKI JACKET",
    unit: "件",
    season: "aw",
    blurb: "滑雪服看防水透湿（10K/10K 起）、保暖填充与雪裙细节，专业品牌与高端雪线价差大。",
    drivers: ["防水透湿指数", "保暖填充", "雪裙与通风拉链", "品牌专业线"],
    tip: "新手可租可买入门三合一；常滑选 20K 以上防水与 Recco 救援反射器。雪场穿搭也看颜色，亮色更安全。",
    offers: offers(
      [
        ["decathlon", 399, 999, "初学者防水滑雪服"],
        ["camel", 399, 999, "防风防水滑雪服"],
        ["toread", 499, 1199, "三合一滑雪服"],
      ],
      [
        ["thenorthface", 1299, 2799, "DryVent 滑雪服"],
        ["columbia", 999, 2199, "Omni-Tech 滑雪服"],
        ["bosideng", 899, 1999, "滑雪羽绒服"],
      ],
      [
        ["descente", 2999, 6999, "瑞士国家队滑雪服"],
        ["bogner", 3900, 7900, "Bogner 滑雪夹克"],
        ["mammut", 2500, 5500, "La Liste 滑雪服"],
        ["kolonsport", 1990, 3990, "滑雪夹克"],
      ]
    ),
  },
  {
    id: "swim-trunks",
    categoryId: "sport",
    name: "泳裤",
    en: "SWIM TRUNKS",
    unit: "条",
    season: "ss",
    blurb: "泳裤看面料（聚酯 / 尼龙四面弹）、内衬与长度，专业泳训与度假沙滩款不同。",
    drivers: ["四面弹速干面料", "内衬与抽绳", "长度（及膝 / 短款）", "抗氯与防晒"],
    tip: "泳训选及膝、抗氯的专业款；度假选短款印花速干款。贴身衣物建议试穿，注意内衬是否舒适。",
    offers: offers(
      [
        ["decathlon", 39, 129, "速干泳裤"],
        ["lining", 59, 159, "及膝泳训裤"],
        ["anta", 59, 169, "速干沙滩泳裤"],
        ["peak", 59, 159, "印花泳裤"],
      ],
      [
        ["speedo", 199, 459, "及膝泳训裤 / 沙滩裤"],
        ["puma", 159, 359, "速干泳裤"],
        ["lacoste", 290, 590, "印花泳裤"],
      ],
      [
        ["ralphlauren", 490, 990, "Polo 印花泳裤"],
        ["patagonia", 399, 790, "Wavefarer 沙滩泳裤"],
        ["sandro", 690, 1290, "印花泳裤"],
      ]
    ),
  },
  {
    id: "tracksuit",
    categoryId: "sport",
    name: "运动套装",
    en: "TRACKSUIT",
    unit: "套",
    season: "all",
    blurb: "运动套装（卫衣 + 长裤）看面料克重、版型与品牌运动线，成套穿省心。",
    drivers: ["面料克重与抓绒", "版型（宽松 / 修身）", "品牌运动线", "是否可拆开搭配"],
    tip: "选重磅棉或速干针织套装，成套穿或拆开都好搭；注意上衣与裤长比例，宽松款避免上下都过于肥大。",
    offers: offers(
      [
        ["anta", 199, 499, "针织运动套装"],
        ["lining", 249, 599, "运动卫衣套装"],
        ["xtep", 169, 459, "休闲运动套装"],
        ["361", 169, 459, "针织运动套装"],
      ],
      [
        ["nike", 499, 1299, "Club / Tech Fleece 套装"],
        ["adidas", 499, 1299, "Essentials 运动套装"],
        ["puma", 499, 1099, "经典运动套装"],
        ["champion", 499, 999, "Reverse Weave 卫衣套装"],
      ],
      [
        ["lululemon", 1500, 3000, "ABC / 训练套装"],
        ["onrunning", 1290, 2490, "运动套装"],
        ["descente", 1990, 3990, "针织运动套装"],
      ]
    ),
  },
];

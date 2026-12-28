import type { ProductDraft } from "../types";
import { offers } from "./shared";

/**
 * 配饰：皮带、包袋、钱包卡包、围巾帽子、袜子手套、墨镜与领饰
 * 报价品牌只保留在东莞有已核实门店的品牌（data/brands.ts 中带 scope 者）；
 * 某档在东莞暂无在售样本时保留空数组，由定价引擎与页面标注「暂无参考」，不引用外地品牌充数。
 */
export const ACCESSORIES: ProductDraft[] = [
  {
    id: "belt",
    categoryId: "accessories",
    name: "皮带",
    en: "BELT",
    unit: "条",
    season: "all",
    blurb: "从 PU 到小牛皮与手工五金，皮带的价格跨度主要来自皮料与品牌。",
    drivers: ["头层牛皮 / 小牛皮", "扣头材质", "产地", "品牌"],
    tip: "日常选 3.5cm 头层牛皮针扣或自动扣；正式场合选 3cm 以内小牛皮。高端档很大一部分是扣头与品牌溢价。",
    offers: offers(
      [
        ["hotwind", 79, 199, "基础牛皮 / PU 腰带"],
        ["semir", 69, 169, "休闲针扣腰带"],
      ],
      [
        ["goldlion", 299, 699, "商务自动扣皮带"],
        ["tommy", 390, 790, "Flag 帆布 / 皮带"],
        ["septwolves", 199, 399, "牛皮商务皮带"],
      ],
      [
        ["coach", 690, 1500, "马车扣 / 双面皮带"],
      ]
    ),
  },
  {
    id: "bag",
    categoryId: "accessories",
    name: "双肩包",
    en: "BACKPACK",
    unit: "个",
    season: "all",
    blurb: "通勤与旅行双肩包，材质、容量与五金决定实用度，高端档溢价最高。",
    drivers: ["材质（尼龙 / 牛皮 / 帆布）", "容量与分区", "五金", "产地"],
    tip: "通勤选带 15.6 寸电脑仓与防泼水面料；商务选轻量尼龙或头层牛皮。高端档先想清楚使用频率，再决定是否为品牌溢价买单。",
    offers: offers(
      [
        ["hotwind", 129, 359, "通勤双肩包"],
        ["decathlon", 79, 249, "运动双肩包"],
      ],
      [
        ["goldlion", 399, 999, "商务皮质双肩包"],
      ],
      [
        ["coach", 1500, 3500, "男士皮革双肩包"],
      ]
    ),
  },
  {
    id: "crossbody-bag",
    categoryId: "accessories",
    name: "斜挎包",
    en: "CROSSBODY BAG",
    unit: "个",
    season: "all",
    blurb: "斜挎包与胸包，轻便通勤与街头穿搭，材质与五金决定质感。",
    drivers: ["材质（尼龙 / 牛皮 / 帆布）", "容量与分区", "五金与拉链", "品牌"],
    tip: "通勤选可放 11 寸平板或 A4 文件的中号款；胸包选防泼水尼龙更轻便。背带宽度 ≥3.5cm 更舒适。",
    offers: offers(
      [
        ["hotwind", 99, 299, "通勤斜挎包"],
        ["semir", 79, 199, "帆布斜挎包"],
      ],
      [
        ["goldlion", 399, 999, "商务斜挎包"],
        ["tommy", 490, 990, "尼龙斜挎包"],
        ["jackjones", 199, 499, "机能斜挎包"],
      ],
      [
        ["coach", 1200, 2800, "皮革斜挎包"],
      ]
    ),
  },
  {
    id: "briefcase",
    categoryId: "accessories",
    name: "手提包",
    en: "BRIEFCASE",
    unit: "个",
    season: "all",
    blurb: "公文包与手提包，皮质、容量与五金决定商务气场与价格。",
    drivers: ["头层牛皮 / 尼龙", "容量与电脑隔层", "五金与提手", "产地"],
    tip: "商务通勤选可放 15.6 寸电脑的轻量款；真皮款更正式但自重较大。提手与拉链五金是最容易看出档次的地方。",
    offers: offers(
      [
        ["hotwind", 129, 399, "商务手提包"],
      ],
      [
        ["goldlion", 499, 1299, "商务手提公文包"],
      ],
      [
        ["coach", 1800, 4000, "皮革公文包"],
      ]
    ),
  },
  {
    id: "wallet",
    categoryId: "accessories",
    name: "钱包",
    en: "WALLET",
    unit: "个",
    season: "all",
    blurb: "短夹与长夹，皮料、衬里与五金决定耐用度与档次。",
    drivers: ["头层牛皮 / 小牛皮", "卡位与结构", "五金", "产地"],
    tip: "日常选 6–8 卡位短夹；小牛皮更细腻，植鞣革会随使用变色。注意内衬与缝线，避免只看外观。",
    offers: offers(
      [
        ["hotwind", 59, 159, "牛皮 / PU 短夹"],
      ],
      [
        ["goldlion", 299, 699, "商务长夹"],
        ["tommy", 390, 790, "Flag 皮革卡包"],
      ],
      [
        ["coach", 690, 1500, "牛皮短夹 / 卡包"],
      ]
    ),
  },
  {
    id: "card-holder",
    categoryId: "accessories",
    name: "卡包",
    en: "CARD HOLDER",
    unit: "个",
    season: "all",
    blurb: "卡包看皮料、卡位数量与做工，是小件皮具里最能体现质感的选择。",
    drivers: ["头层牛皮 / 小牛皮", "卡位数量", "缝线与油边", "品牌"],
    tip: "日常 4–6 卡位足够；选头层牛皮或植鞣革，越用越有光泽。高端档卡包属于入门级皮具，适合作为礼物。",
    offers: offers(
      [
        ["hotwind", 39, 119, "牛皮卡包"],
        ["semir", 29, 89, "基础卡包"],
      ],
      [
        ["goldlion", 199, 499, "商务卡包"],
        ["tommy", 290, 590, "Flag 皮革卡包"],
        ["ck", 190, 450, "皮革卡包"],
      ],
      [
        ["coach", 590, 1290, "牛皮卡包"],
      ]
    ),
  },
  {
    id: "scarf",
    categoryId: "accessories",
    name: "围巾",
    en: "SCARF",
    unit: "条",
    season: "aw",
    blurb: "羊毛、羊绒与真丝围巾，纤维与织法决定保暖与垂感。",
    drivers: ["羊毛 / 羊绒 / 真丝", "克重与尺寸", "织法", "产地"],
    tip: "入门选羊毛或羊绒混纺；纯羊绒更轻暖但需防勾丝。格纹与纯色最百搭，高端档溢价在面料与品牌经典图案。",
    offers: offers(
      [
        ["uniqlo", 99, 249, "羊毛混纺围巾 / 针织围脖"],
        ["semir", 79, 199, "针织围巾"],
      ],
      [
        ["lacoste", 390, 790, "针织 / 羊毛围巾"],
        ["tommy", 390, 790, "格纹羊毛围巾"],
      ],
      []
    ),
  },
  {
    id: "hat",
    categoryId: "accessories",
    name: "棒球帽",
    en: "BASEBALL CAP",
    unit: "顶",
    season: "all",
    blurb: "棒球帽看面料、帽型与品牌标识，是最日常的配饰单品。",
    drivers: ["面料（棉 / 羊毛 / 尼龙）", "帽型与做工", "调节扣", "品牌"],
    tip: "棒球帽看帽檐弧度与头围调节，弯檐更修饰脸型；选纯棉或水洗棉更透气，羊毛混纺适合秋冬。",
    offers: offers(
      [
        ["hla", 49, 129, "纯棉棒球帽"],
        ["semir", 39, 109, "基础棒球帽"],
        ["hotwind", 49, 129, "纯色棒球帽"],
      ],
      [
        ["mlb", 199, 399, "经典 NY / LA 棒球帽"],
        ["newera", 199, 399, "9FORTY 棒球帽"],
        ["lacoste", 290, 590, "棉质棒球帽"],
        ["newbalance", 199, 399, "运动棒球帽"],
        ["zara", 129, 299, "水洗棉棒球帽"],
      ],
      []
    ),
  },
  {
    id: "bucket-hat",
    categoryId: "accessories",
    name: "渔夫帽",
    en: "BUCKET HAT",
    unit: "顶",
    season: "ss",
    blurb: "渔夫帽看面料（棉 / 尼龙）、帽檐定型与防晒功能，户外与街头都常见。",
    drivers: ["面料（棉 / 尼龙）", "帽檐定型", "UPF 防晒", "品牌"],
    tip: "选帽檐内置定型丝、可折叠收纳的款式；户外选带 UPF50+ 与防风绳的尼龙渔夫帽，日常选水洗棉更百搭。",
    offers: offers(
      [
        ["decathlon", 49, 129, "UPF50+ 渔夫帽"],
        ["semir", 39, 109, "水洗棉渔夫帽"],
        ["hotwind", 49, 129, "纯色渔夫帽"],
      ],
      [
        ["columbia", 159, 359, "UPF50 渔夫帽"],
        ["mlb", 199, 399, "渔夫帽"],
      ],
      []
    ),
  },
  {
    id: "beanie",
    categoryId: "accessories",
    name: "毛线帽",
    en: "BEANIE",
    unit: "顶",
    season: "aw",
    blurb: "针织帽看羊毛 / 羊绒含量、织法与帽型，冬季保暖刚需。",
    drivers: ["羊毛 / 羊绒含量", "织法与克重", "翻边与帽型", "品牌"],
    tip: "美丽诺羊毛不扎肤，羊绒更轻暖；翻边款更显脸小。头围偏大选有弹力的罗纹织法。",
    offers: offers(
      [
        ["uniqlo", 59, 149, "羊毛混纺针织帽"],
        ["hla", 49, 129, "基础毛线帽"],
        ["semir", 39, 109, "加绒针织帽"],
      ],
      [
        ["lacoste", 290, 590, "羊毛针织帽"],
        ["tommy", 290, 590, "针织毛线帽"],
        ["newbalance", 129, 299, "运动针织帽"],
      ],
      []
    ),
  },
  {
    id: "socks",
    categoryId: "accessories",
    name: "袜子",
    en: "SOCKS",
    unit: "双",
    season: "all",
    blurb: "从基础棉袜到海岛棉与羊绒袜，纱线成分与织法决定舒适度。",
    drivers: ["棉 / 羊毛 / 羊绒", "纱支与织法", "袜口回弹", "产地"],
    tip: "日常选精梳棉或羊毛混纺、袜口不勒；运动选加厚毛巾底。正装选长筒袜，坐下不露腿毛。",
    offers: offers(
      [
        ["uniqlo", 19, 49, "精梳棉 / 羊毛混纺袜"],
        ["threegun", 15, 39, "棉质商务袜"],
      ],
      [
        ["ck", 59, 149, "棉质 / 运动袜"],
        ["champion", 49, 129, "运动中筒袜"],
        ["lacoste", 59, 149, "珠地棉袜"],
      ],
      []
    ),
  },
  {
    id: "gloves",
    categoryId: "accessories",
    name: "手套",
    en: "GLOVES",
    unit: "副",
    season: "aw",
    blurb: "手套看材质（羊绒 / 小羊皮 / 防水面料）与触屏功能，通勤与户外需求不同。",
    drivers: ["羊绒 / 羊毛", "小羊皮 / 麂皮", "防水与触屏", "品牌"],
    tip: "通勤选可触屏的羊绒或羊毛混纺款；骑行与滑雪选防风防水加厚款。皮手套注意尺码，太紧影响血液循环。",
    offers: offers(
      [
        ["uniqlo", 79, 199, "羊毛混纺触屏手套"],
        ["decathlon", 49, 149, "防风保暖手套"],
        ["hotwind", 59, 159, "加绒触屏手套"],
      ],
      [
        ["columbia", 159, 359, "防风保暖手套"],
        ["lacoste", 290, 590, "羊毛手套"],
      ],
      []
    ),
  },
  {
    id: "sunglasses",
    categoryId: "accessories",
    name: "墨镜",
    en: "SUNGLASSES",
    unit: "副",
    season: "ss",
    blurb: "太阳镜的价差来自镜片、镜架材质与品牌设计，高端档溢价最高。",
    drivers: ["镜片（偏光 / 蔡司等）", "镜架材质（板材 / 金属）", "设计", "品牌"],
    tip: "驾驶选偏光镜片，日常选 UV400 即可；板材镜架更有质感但较重，钛架更轻。高端档的镜片与镜架未必成比例升级，先看脸型与佩戴舒适度。",
    offers: offers(
      [
        ["uniqlo", 99, 249, "UV400 基础太阳镜"],
        ["decathlon", 79, 199, "运动偏光太阳镜"],
      ],
      [],
      []
    ),
  },
  {
    id: "tie",
    categoryId: "accessories",
    name: "领带",
    en: "TIE",
    unit: "条",
    season: "all",
    blurb: "从涤丝到真丝提花与手工卷边，面料与工艺决定领带档次。",
    drivers: ["真丝 / 羊毛", "提花 / 印花工艺", "手工卷边", "产地"],
    tip: "入门选真丝或涤丝混纺纯色款；正式场合看是否手工卷边与内衬。宽度 7–8cm 最百搭，窄领带更休闲。",
    offers: offers(
      [
        ["hla", 59, 159, "真丝 / 涤丝商务领带"],
        ["romon", 69, 169, "提花领带"],
        ["semir", 49, 129, "基础纯色领带"],
      ],
      [
        ["goldlion", 199, 499, "真丝提花领带"],
        ["septwolves", 159, 399, "真丝领带"],
      ],
      []
    ),
  },
  {
    id: "bow-tie",
    categoryId: "accessories",
    name: "领结",
    en: "BOW TIE",
    unit: "个",
    season: "all",
    blurb: "领结用于婚礼、晚宴与礼服场合，真丝、手工卷边与品牌决定价格。",
    drivers: ["真丝 / 羊毛", "手工卷边", "是否预系 / 可调节", "产地"],
    tip: "正式场合选可调节的真丝手打款；婚礼新郎与伴郎团可统一色系。成衣领结 7cm 左右最百搭。",
    offers: offers(
      [
        ["hla", 39, 99, "预系式领结"],
        ["romon", 49, 129, "真丝混纺领结"],
        ["semir", 39, 99, "婚礼领结"],
        ["hotwind", 39, 99, "纯色领结"],
      ],
      [
        ["goldlion", 129, 299, "真丝领结"],
        ["seven", 159, 359, "真丝提花领结"],
      ],
      []
    ),
  },
  {
    id: "cufflinks",
    categoryId: "accessories",
    name: "袖扣",
    en: "CUFFLINKS",
    unit: "对",
    season: "all",
    blurb: "袖扣是正装细节的点睛之笔，材质（珐琅 / 母贝 / 金属）与工艺决定价格。",
    drivers: ["材质（珐琅 / 母贝 / 银）", "镀层与做工", "品牌", "是否法式衬衫专用"],
    tip: "法式双叠袖衬衫才需要袖扣；第一对选银色或母贝圆形款最百搭。注意与袖口尺寸匹配。",
    offers: offers(
      [
        ["hla", 59, 159, "金属袖扣"],
        ["romon", 69, 169, "商务袖扣"],
      ],
      [
        ["goldlion", 199, 459, "珐琅袖扣"],
        ["seven", 199, 459, "珐琅袖扣"],
      ],
      []
    ),
  },
];

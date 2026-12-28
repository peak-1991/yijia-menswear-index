import type { Venue, VenueKind } from "./types";

export const VENUE_KIND_LABEL: Record<VenueKind, string> = {
  wholesale: "批发市场",
  mall: "购物中心",
  outlet: "奥特莱斯",
  department: "百货商场",
};

export const VENUE_KIND_ORDER: VenueKind[] = [
  "wholesale",
  "mall",
  "outlet",
  "department",
];

/**
 * 东莞男装相关的商圈、批发市场与商场，只收录能在地图或公开资料里核实的实体。
 * 「店内已核实男装门店」来自 stores.ts 的 venueId 关联。
 */
export const VENUES: Venue[] = [
  /* ────────────── 批发市场 ────────────── */
  {
    id: "fumin-fashion-city",
    name: "虎门富民时装城",
    en: "Fumin Fashion City",
    kind: "wholesale",
    town: "虎门镇",
    address: "虎门镇银龙路 24 号",
    opened: "1993 年",
    scale: "占地约 1.3 万平方米",
    intro:
      "虎门富民服务公司旗下的龙头服装批发市场，位于虎门银龙路、紧邻黄河时装城，是虎门服装商圈的专业市场地标。市场以时装批发为主、覆盖男女装，采购男装可重点看专营男装与休闲装的档口。",
    priceNote:
      "批发拿货价与零售价并存，批量越大单价越低；具体以档口当日报价为准。",
    menswear: ["男装档口", "时装批发", "休闲男装"],
    aliases: ["富民", "虎门富民", "富民服装城"],
    sourceIds: ["baike-fumin", "map360"],
  },
  {
    id: "huanghe-fashion-city",
    name: "虎门黄河时装城",
    en: "Huanghe Fashion City",
    kind: "wholesale",
    town: "虎门镇",
    address: "虎门镇虎门大道",
    opened: "1999 年 11 月",
    scale: "1–4 楼约 1400 多间铺位",
    intro:
      "位于虎门大道的大型时装批发中心：1–4 楼为大型时装批发商铺，5 楼为华润万家，6 楼为中国（虎门）国际服装交易会主会场。经营中高档服装的现货批发、零售与品牌加盟，是虎门服装商圈的地标之一。",
    priceNote:
      "以现货批发为主，也做零售；拿货价随款式、面料与数量浮动，中高档款占比高。",
    menswear: ["中高档时装批发", "现货批发", "品牌加盟"],
    aliases: ["黄河", "黄河时装城", "虎门黄河"],
    sourceIds: ["baike-huanghe", "osm", "map360"],
  },
  {
    id: "dalang-knitwear-trade-center",
    name: "大朗毛织贸易中心",
    en: "Dalang Knitwear Trade Center",
    kind: "wholesale",
    town: "大朗镇",
    address: "大朗镇富康路 1 号",
    scale: "占地 113 亩，建筑面积近 12 万平方米，1800 多间商铺",
    intro:
      "中国羊毛衫名镇大朗的核心毛织交易市场，经营成品毛衣、毛织辅料与针织机械，是中国（大朗）国际毛织产品交易会的举办地。男装毛衫、毛衣与针织衫的看样、采购可以这里为起点。",
    priceNote:
      "工厂与一级批发商集中，按件计价、可小批量拿货；原料价格与旺季行情会带来波动。",
    menswear: ["毛衫 / 毛衣", "针织衫", "毛织辅料"],
    aliases: ["大朗毛织", "毛织贸易中心", "毛织市场"],
    sourceIds: ["baike-dalang", "map360"],
  },

  /* ────────────── 购物中心 ────────────── */
  {
    id: "guomao-city",
    name: "民盈·国贸城",
    en: "DG Mall",
    kind: "mall",
    town: "东城街道",
    address: "鸿福东路 1 号",
    intro:
      "东莞中心城区的大型购物中心，位于鸿福东路、与民盈·国贸中心相连。场内可检索到 JACK&JONES、雅戈尔、FILA、斯凯奇等男装、正装与运动门店，是中心城区男装品牌最集中的商场之一。",
    priceNote:
      "品牌正价零售为主，节假日与商场店庆会有满减或折扣活动。",
    menswear: ["休闲男装", "商务正装", "运动时尚"],
    aliases: ["国贸城", "民盈国贸", "国贸中心", "民盈·国贸中心"],
    sourceIds: ["osm", "map360"],
  },
  {
    id: "songshanlake-mixc",
    name: "松山湖万象汇",
    en: "Songshan Lake MixC One",
    kind: "mall",
    town: "松山湖",
    address: "新城路 11 号",
    opened: "2022 年 9 月 24 日",
    scale: "超 300 家品牌，其中超 100 家为城市首进品牌",
    intro:
      "华润万象生活布局东莞的首个商业项目，位于松山湖新城路。场内可检索到 GXG、雅戈尔、迪桑特、URBAN REVIVO 等男装、正装、高端运动与快时尚门店。",
    priceNote:
      "商场正价零售，部分品牌有开业、店庆与换季活动。",
    menswear: ["都市休闲", "商务正装", "高端运动", "快时尚"],
    aliases: ["万象汇", "松山湖万象汇", "MixC"],
    sourceIds: ["dg-ssl", "map360"],
  },
  {
    id: "dongcheng-wanda",
    name: "东城万达广场",
    en: "Dongcheng Wanda Plaza",
    kind: "mall",
    town: "东城街道",
    address: "东纵路 208 号",
    intro:
      "东城街道的大型商业综合体，场内可检索到优衣库（1F）、JACK&JONES（2 层 2017B）、回力 1927（F2）等男装门店，覆盖基础款、都市休闲与平价鞋履。",
    priceNote:
      "商场正价零售，餐饮娱乐带动周末客流，促销以商场活动为准。",
    menswear: ["基础款", "都市休闲", "平价鞋履"],
    aliases: ["东城万达", "万达广场"],
    sourceIds: ["osm", "map360"],
  },
  {
    id: "changan-wanda",
    name: "长安万达广场",
    en: "Chang'an Wanda Plaza",
    kind: "mall",
    town: "长安镇",
    address: "东门中路 1 号",
    intro:
      "长安镇的大型商业综合体，场内可检索到优衣库（1F）与 361°（2 层）等男装与运动门店；附近东门中路另有耐克换季优惠店。",
    priceNote: "品牌正价零售为主，换季时有折扣。",
    menswear: ["基础款", "运动"],
    aliases: ["长安万达", "万达广场"],
    sourceIds: ["osm", "map360"],
  },
  {
    id: "humen-wanda",
    name: "虎门万达广场",
    en: "Humen Wanda Plaza",
    kind: "mall",
    town: "虎门镇",
    address: "博涌社区连升北路 388 号",
    intro:
      "虎门镇的大型商业综合体，场内可检索到七匹狼（F2）等男装门店，与虎门服装商圈的批发市场形成「批零互补」：想买带吊牌与售后的品牌款可以来这里。",
    priceNote: "品牌正价零售，活动以商场与品牌门店为准。",
    menswear: ["商务休闲男装"],
    aliases: ["虎门万达", "万达广场"],
    sourceIds: ["map360"],
  },
  {
    id: "houjie-wanda",
    name: "厚街万达广场",
    en: "Houjie Wanda Plaza",
    kind: "mall",
    town: "厚街镇",
    address: "体育路 8 号",
    intro:
      "厚街镇的大型商业综合体，场内可检索到安踏（2 层）等运动门店；附近的康乐南路一带另有海澜之家、利郎、九牧王、劲霸等男装门店，是厚街男装零售最集中的片区。",
    priceNote: "正价零售，节日有商场统一促销。",
    menswear: ["运动", "商务男装街区"],
    aliases: ["厚街万达", "万达广场"],
    sourceIds: ["osm", "map360"],
  },
  {
    id: "huiyicheng",
    name: "汇一城购物中心",
    en: "Huiyicheng",
    kind: "mall",
    town: "南城街道",
    address: "鸿福路 200 号",
    intro:
      "南城鸿福路商圈的老牌购物中心，场内可检索到优衣库、GAP、斯凯奇等基础款、美式休闲与休闲鞋门店。",
    priceNote: "正价零售，换季与节假日有折扣活动。",
    menswear: ["基础款", "美式休闲", "休闲鞋"],
    aliases: ["汇一城", "第一国际"],
    sourceIds: ["map360"],
  },
  {
    id: "xinghecheng",
    name: "星河城",
    en: "Xinghecheng",
    kind: "mall",
    town: "东城街道",
    address: "商业街路与东升路交汇处",
    intro:
      "东城街道的商业项目，地图可检索到 ZARA 等快时尚男装门店；具体铺位以商场导览为准。",
    priceNote: "快时尚正价为主，季末折扣力度较大。",
    menswear: ["快时尚", "都市休闲"],
    aliases: ["星河城购物中心"],
    sourceIds: ["map360"],
  },
  {
    id: "shidaicheng",
    name: "时代城广场",
    en: "Times City Plaza",
    kind: "mall",
    town: "南城街道",
    address: "宏伟路 1 号（彩怡百货南城店）",
    intro:
      "南城宏伟路的购物中心，场内可检索到七匹狼（1 楼）、耐克与罗蒙（彩怡百货南城店 F2 层）等商务休闲、运动与正装门店。",
    priceNote: "百货与品牌正价零售，活动以商场为准。",
    menswear: ["商务休闲", "西服 / 正装", "运动"],
    aliases: ["时代城", "彩怡百货"],
    sourceIds: ["map360"],
  },
  {
    id: "xianglong-plaza",
    name: "常平翔龙天地广场",
    en: "Xianglong Plaza",
    kind: "mall",
    town: "常平镇",
    address: "常平大道 88 号（板石村）",
    intro:
      "常平镇的大型商业项目，场内可检索到无印良品（1 层）等生活方式与基础男装门店；周边常朗路另有波司登门店。",
    priceNote: "正价零售为主。",
    menswear: ["简约基础款"],
    aliases: ["翔龙天地", "常平翔龙广场", "翔龙广场"],
    sourceIds: ["osm", "map360"],
  },
  {
    id: "changan-vanke-mall",
    name: "长安万科广场",
    en: "Chang'an Vanke Mall",
    kind: "mall",
    town: "长安镇",
    address: "长青南路 1 号",
    intro:
      "长安镇的商业综合体，场内可检索到卡宾（F2）等设计师休闲男装门店。",
    priceNote: "品牌正价零售。",
    menswear: ["设计师男装", "潮流休闲"],
    aliases: ["长安万科", "万科广场"],
    sourceIds: ["map360"],
  },
  {
    id: "wanxiang-binhai",
    name: "万象滨海购物村",
    en: "Wanxiang Binhai",
    kind: "mall",
    town: "滨海湾新区",
    address: "东湾大道滨海湾段 19 号（滨海广场 15 栋）",
    intro:
      "滨海湾新区的商业项目。地图可检索到 FILA（15 栋 L225）、迪桑特与 URBAN REVIVO（滨海广场 15 栋 245 铺附近）等运动时尚、高端运动与快时尚门店。",
    priceNote: "标价与折扣以各门店实际活动为准。",
    menswear: ["运动时尚", "高端运动", "快时尚"],
    aliases: ["滨海湾", "滨海广场", "滨海购物村"],
    sourceIds: ["map360"],
  },

  /* ────────────── 奥特莱斯 ────────────── */
  {
    id: "longwan-outlet",
    name: "龙湾奥特莱斯",
    en: "Longwan Outlets",
    kind: "outlet",
    town: "万江街道",
    address: "万道路万江段 27 号",
    intro:
      "万江街道的奥特莱斯项目，场内可检索到 GXG、森马等男装门店，适合找品牌过季款与折扣款。",
    priceNote:
      "奥莱折扣价，通常低于正价门店；款式以过季、专供与库存为主，尺码不全属常态。",
    menswear: ["男装折扣", "过季款"],
    aliases: ["龙湾奥莱", "奥莱"],
    sourceIds: ["map360"],
  },
  {
    id: "wangnan-outlet",
    name: "旺南奥特莱斯",
    en: "Wangnan Outlets",
    kind: "outlet",
    town: "南城街道",
    address: "莞太路南城段 115 号",
    intro:
      "南城莞太路的奥特莱斯，地图可检索到阿迪达斯（汇胜奥特莱斯精品优惠店）等运动男装折扣门店。",
    priceNote: "奥莱折扣价，款式与尺码以库存为准。",
    menswear: ["运动折扣"],
    aliases: ["旺南", "汇胜奥特莱斯", "奥莱"],
    sourceIds: ["map360"],
  },

  /* ────────────── 百货商场 ────────────── */
  {
    id: "humen-rainbow",
    name: "天虹商场（虎门店）",
    en: "Rainbow (Humen)",
    kind: "department",
    town: "虎门镇",
    address: "连升中路 38 号",
    intro:
      "虎门连升中路的百货商场，场内可检索到比音勒芬（F3）等高端高尔夫休闲男装门店。",
    priceNote: "百货正价零售，会员与节日有满减。",
    menswear: ["高端商务", "高尔夫休闲"],
    aliases: ["虎门天虹", "天虹"],
    sourceIds: ["map360"],
  },
  {
    id: "changan-rainbow",
    name: "天虹商场（长安店）",
    en: "Rainbow (Chang'an)",
    kind: "department",
    town: "长安镇",
    address: "德政中路 218 号",
    intro:
      "长安镇的百货商场，场内可检索到罗蒙（2 层）等正装男装门店；镇内怡安百货另有柒牌专店。",
    priceNote: "百货正价零售，促销以门店为准。",
    menswear: ["西服 / 正装", "商务男装"],
    aliases: ["长安天虹", "天虹"],
    sourceIds: ["map360"],
  },
];

export const VENUE_MAP: Record<string, Venue> = Object.fromEntries(
  VENUES.map((venue) => [venue.id, venue]),
);

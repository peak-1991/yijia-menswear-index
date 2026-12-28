export interface Source {
  id: string;
  name: string;
  kind: string;
  url?: string;
  usage: string;
  accessed: string;
  note?: string;
}

export const DATA_AS_OF = "2026.12";
export const DATA_ACCESSED = "2026-12-28";

/**
 * 每条数据的来源编号指向这里。
 * 这是人工核对的公开资料清单，不是实时数据接口。
 */
export const SOURCES: Source[] = [
  {
    id: "yishion-about",
    name: "以纯官网《关于 YISHION 以纯》",
    kind: "品牌官网",
    url: "https://www.yishion.com.cn/about",
    usage:
      "核对东莞市以纯集团有限公司 1997 年成立、业务涵盖男装 / 女装 / 童装及潮流配衬，以及 Y:2、TEEBOX 等旗下品牌。",
    accessed: DATA_ACCESSED,
  },
  {
    id: "eminu-efu",
    name: "中服网 · 依米奴品牌页",
    kind: "行业媒体品牌库",
    url: "http://zs.efu.com.cn/eminu/",
    usage:
      "核对 EMINU 依米奴 1996 年创立、运营方东莞市星达实业有限公司（原东莞市鸿越服装有限公司）及虎门镇怀德社区怀林路 8 号星达工业园地址。",
    accessed: DATA_ACCESSED,
  },
  {
    id: "songying-profile",
    name: "松鹰 PINE&EAGLE 公开品牌资料",
    kind: "公开品牌资料",
    usage:
      "核对东莞市松鹰实业有限公司 1987 年成立、生产基地位于虎门镇、品牌运营总部在香港，以及商务男装定位。",
    accessed: DATA_ACCESSED,
    note: "来源为中服网、品牌网等公开品牌简介，经 360 搜索摘要核对；未找到当前可访问的品牌官网。",
  },
  {
    id: "xinhuwei-profile",
    name: "新虎威 NEWHUWEI 公开品牌资料",
    kind: "公开品牌资料",
    usage:
      "核对东莞市新虎威实业有限公司 1991 年成立、前身东莞虎威鞋业有限公司及男鞋主业。",
    accessed: DATA_ACCESSED,
    note: "来源为品牌网、鞋业媒体公开简介，经 360 搜索摘要核对；未找到当前可访问的品牌官网。",
  },
  {
    id: "baike-fumin",
    name: "360 百科《虎门富民服装批发市场》",
    kind: "百科",
    url: "https://baike.so.com/doc/6109608-6322731.html",
    usage:
      "核对虎门富民服务公司创建于 1992 年、旗下拥有富民时装城等市场，以及「位于虎门银龙路」等信息；开业年份与占地规模参考中服网、CNPP 等公开简介的搜索摘要。",
    accessed: DATA_ACCESSED,
  },
  {
    id: "baike-huanghe",
    name: "360 百科《黄河时装城》",
    kind: "百科",
    url: "https://baike.so.com/",
    usage:
      "核对黄河时装城 1999 年 11 月开业、1–4 楼约 1400 多间铺位、5 楼华润万家、6 楼为中国（虎门）国际服装交易会主会场，以及批发 / 零售 / 品牌加盟的业态。",
    accessed: DATA_ACCESSED,
    note: "站内词条：黄河时装城。",
  },
  {
    id: "baike-dalang",
    name: "360 百科《大朗毛织贸易中心》",
    kind: "百科",
    url: "https://baike.so.com/",
    usage:
      "核对大朗毛织贸易中心位于大朗镇富康路 1 号、占地 113 亩、建筑面积近 12 万平方米、1800 多间商铺，以及成品毛衣 / 辅料 / 机械的经营范围与交易会举办地信息。",
    accessed: DATA_ACCESSED,
    note: "站内词条：大朗毛织贸易中心。",
  },
  {
    id: "dg-ssl",
    name: "东莞市人民政府网（松山湖万象汇开业报道）",
    kind: "政府公开信息",
    url: "https://ssl.dg.gov.cn/",
    usage:
      "核对松山湖万象汇 2022 年 9 月 24 日开业、华润万象生活布局东莞的首个项目、超 300 家品牌与超 100 家城市首进品牌。",
    accessed: DATA_ACCESSED,
    note: "站内报道摘要。",
  },
  {
    id: "map360",
    name: "360 地图商户 POI 检索",
    kind: "地图数据",
    url: "https://map.360.cn/",
    usage:
      "逐条检索品牌与商场，记录门店名称、所在商场 / 楼层铺位、街道地址与所属镇街；门店记录以「地图上可检索到」为口径，不代表实时营业状态。",
    accessed: DATA_ACCESSED,
    note: "2026.12 逐品牌检索东莞门店，核对名称、商场 / 楼层铺位与地址，并剔除酒店、工厂、同名不同业商户等非门店结果。",
  },
  {
    id: "osm",
    name: "OpenStreetMap（Overpass API）",
    kind: "开放地图数据",
    url: "https://www.openstreetmap.org/",
    usage:
      "核对部分商场与市场的名称、地址与坐标，例如民盈·国贸城、东城万达广场、长安万达广场、华南 MALL 等。",
    accessed: DATA_ACCESSED,
    note: "© OpenStreetMap contributors，ODbL 许可。",
  },
];

/**
 * 价格参考口径：近 3 个月公开零售参考价（更新至 2026.12）。
 * 表格里的渠道类型是整理近 3 个月参考区间时参照的公开渠道，不是实时数据接口；
 * 最终到手参考价 = 近 3 个月参考价 × 东莞城市系数，不再叠加季度与活动系数。
 */
export interface SampleSource {
  id: string;
  name: string;
  zh: string;
  channel: string;
  coverage: string;
  usage: string;
  weight: string;
}

export const SAMPLE_SOURCES: SampleSource[] = [
  {
    id: "official",
    name: "Brand Official",
    zh: "品牌官网 / 官方小程序",
    channel: "官方渠道",
    coverage: "东莞有店参考品牌的官方近 3 个月产品线与定价",
    usage: "确认产品线归属、官方定价与在售状态",
    weight: "基准锚点",
  },
  {
    id: "tmall",
    name: "Tmall Flagship",
    zh: "天猫品牌旗舰店",
    channel: "电商渠道",
    coverage: "近 3 个月国内在售款的日常标价与常见到手价",
    usage: "整理近 3 个月常见成交区间，剔除短期异常波动与限量款",
    weight: "主力样本",
  },
  {
    id: "jd",
    name: "JD Flagship",
    zh: "京东品牌旗舰店 / 自营",
    channel: "电商渠道",
    coverage: "近 3 个月自营与品牌旗舰店日常价、会员价",
    usage: "与天猫样本交叉核对，减少单渠道偏差",
    weight: "交叉验证",
  },
  {
    id: "vipshop",
    name: "Vipshop",
    zh: "唯品会品牌特卖",
    channel: "折扣渠道",
    coverage: "近 3 个月品牌特卖与过季款的日常折扣价（不含短期大促）",
    usage: "校准入门与中端档的日常到手价下限",
    weight: "折扣校准",
  },
  {
    id: "outlet",
    name: "Outlet",
    zh: "奥特莱斯 / 品牌折扣店",
    channel: "折扣渠道",
    coverage: "近 3 个月奥莱款与常驻折扣价（不含短期大促）",
    usage: "校准入门与中端档的日常到手价",
    weight: "折扣校准",
  },
  {
    id: "dewu",
    name: "Dewu",
    zh: "得物",
    channel: "潮流交易",
    coverage: "近 3 个月热门款与设计师单品的常见成交价",
    usage: "校验热门款溢价与二级市场价格",
    weight: "溢价校验",
  },
  {
    id: "shihuo",
    name: "Shihuo",
    zh: "识货比价",
    channel: "比价平台",
    coverage: "近 3 个月主流电商与二级市场的同款比价区间",
    usage: "核对同款在不同渠道的价差与异常低价",
    weight: "交叉验证",
  },
  {
    id: "smzdm",
    name: "SMZDM Deals",
    zh: "什么值得买 · 好价",
    channel: "导购社区",
    coverage: "近 3 个月用户爆料的日常好价与品牌活动价",
    usage: "辅助判断常见入手价，剔除单次叠券与限量价",
    weight: "到手价参考",
  },
  {
    id: "douyin",
    name: "Douyin Mall",
    zh: "抖音商城品牌官方旗舰店",
    channel: "直播电商",
    coverage: "近 3 个月品牌自播与商城日常价",
    usage: "补充直播电商渠道的日常售价样本",
    weight: "渠道补充",
  },
  {
    id: "offline",
    name: "Stores & Department Stores",
    zh: "线下百货 / 品牌门店 / 奥莱",
    channel: "线下渠道",
    coverage: "近 3 个月全国参考样本，以及东莞商场、奥莱、批发商圈（南城、东城、虎门、大朗等）的供给结构",
    usage: "观察东莞门店结构与折扣常态，校准东莞城市系数",
    weight: "东莞系数依据",
  },
  {
    id: "overseas",
    name: "Overseas & FX",
    zh: "海外官网与汇率折算",
    channel: "跨境渠道",
    coverage: "近 3 个月香港、日本、欧美官网价格与参考汇率",
    usage: "折算人民币后校准跨境价差",
    weight: "跨境校准",
  },
  {
    id: "reports",
    name: "Public Reports",
    zh: "公开财报与行业报告",
    channel: "公开资料",
    coverage: "品牌年报、零售行业价格带与面料趋势",
    usage: "校验档次划分、品类结构与价格带合理性",
    weight: "结构校验",
  },
];

/** 页面上展示的渠道摘要。 */
export const PRICE_CHANNEL_SUMMARY = [
  "品牌官网 / 官方小程序",
  "天猫",
  "京东",
  "唯品会",
  "奥莱 / 品牌折扣店",
  "得物",
  "识货",
  "什么值得买",
  "中关村在线",
  "抖音商城",
  "线下门店",
  "海外官网",
  "公开财报与行业报告",
].join(" / ");

/**
 * 具体价格参考来源：东莞有店品牌的官方商城 / 天猫旗舰店，以及常用比价与特卖渠道。
 * 这些 URL 只用于人工整理近 3 个月公开零售参考区间，不是实时抓取接口。
 */
export interface PriceSource {
  id: string;
  name: string;
  kind: string;
  url: string;
  usage: string;
}

export const PRICE_SOURCES: PriceSource[] = [
  { id: "uniqlo", name: "优衣库网络旗舰店", kind: "品牌官网", url: "https://www.uniqlo.cn/", usage: "核对轻薄羽绒服、T恤、卫衣、裤装等基础款产品线与日常定价" },
  { id: "hla", name: "海澜之家官网", kind: "品牌官网", url: "https://www.hla.com.cn/", usage: "核对商务衬衫、西裤、羽绒服与大衣等商务男装参考价" },
  { id: "semir", name: "森马官网", kind: "品牌官网", url: "https://www.semir.com/", usage: "核对休闲 T 恤、卫衣、牛仔裤与棉服的入门档参考价" },
  { id: "hotwind", name: "热风天猫旗舰店", kind: "电商旗舰店", url: "https://hotwind.tmall.com/", usage: "核对快时尚鞋服与基础外套、休闲裤的日常价" },
  { id: "decathlon", name: "迪卡侬中国官网", kind: "品牌官网", url: "https://www.decathlon.com.cn/", usage: "核对抓绒衣、防晒衣、冲锋衣裤与运动 T 恤的入门档参考价" },
  { id: "anta", name: "安踏官网", kind: "品牌官网", url: "https://www.anta.cn/", usage: "核对速干 T 恤、运动卫衣、运动裤与防晒衣的入门档参考价" },
  { id: "xtep", name: "特步官网", kind: "品牌官网", url: "https://www.xtep.com/", usage: "核对速干 T 恤、运动裤、运动短裤与三防外套的入门档参考价" },
  { id: "peak", name: "匹克官网", kind: "品牌官网", url: "https://www.peaksport.com/", usage: "核对运动卫衣、运动裤、泳裤与冲锋衣的入门档参考价" },
  { id: "361", name: "361°官网", kind: "品牌官网", url: "https://www.361sport.com/", usage: "核对速干 T 恤、运动裤与高尔夫长裤的入门档参考价" },
  { id: "hengyuanxiang", name: "恒源祥天猫旗舰店", kind: "电商旗舰店", url: "https://hengyuanxiang.tmall.com/", usage: "核对羊毛衫、羊绒混纺与针织马甲的入门档参考价" },
  { id: "yishion", name: "以纯官网", kind: "本地品牌官网", url: "https://www.yishion.com.cn/", usage: "核对东莞本地品牌以纯的羽绒服、卫衣、牛仔裤与休闲裤参考价" },
  { id: "gap", name: "GAP 中国官网", kind: "品牌官网", url: "https://www.gap.cn/", usage: "核对卫衣、T 恤、牛仔外套与卡其裤的基础款参考价" },
  { id: "zara", name: "ZARA 中国官网", kind: "品牌官网", url: "https://www.zara.cn/", usage: "核对快时尚外套、衬衫、针织与裤装的中端档参考价" },
  { id: "jackjones", name: "JACK&JONES 官网", kind: "品牌官网", url: "https://www.jackjones.com.cn/", usage: "核对都市休闲外套、牛仔与裤装的中端档参考价" },
  { id: "lilanz", name: "利郎官网", kind: "品牌官网", url: "https://www.lilanz.com/", usage: "核对商务大衣、西裤、衬衫与外套的中端档参考价" },
  { id: "joeone", name: "九牧王官网", kind: "品牌官网", url: "https://www.jiumuwang.com/", usage: "核对西裤、休闲裤与九分裤的中端档参考价" },
  { id: "youngor", name: "雅戈尔官网", kind: "品牌官网", url: "https://www.youngor.com/", usage: "核对商务衬衫、西裤、单西与双面呢大衣的中端档参考价" },
  { id: "septwolves", name: "七匹狼官网", kind: "品牌官网", url: "http://www.septwolves.com/", usage: "核对茄克、羽绒服与商务休闲裤的中端档参考价" },
  { id: "kboxing", name: "劲霸男装天猫旗舰店", kind: "电商旗舰店", url: "https://kboxing.tmall.com/", usage: "核对茄克、棉服与商务休闲裤的中端档参考价" },
  { id: "seven", name: "柒牌天猫旗舰店", kind: "电商旗舰店", url: "https://qipai.tmall.com/", usage: "核对商务衬衫、西裤与双面呢大衣的中端档参考价" },
  { id: "goldlion", name: "金利来官网", kind: "品牌官网", url: "https://www.goldlion.com/", usage: "核对商务衬衫、羊毛衫与西裤的中端档参考价" },
  { id: "romon", name: "罗蒙官网", kind: "品牌官网", url: "https://www.romon.com/", usage: "核对商务单西、西裤与免烫衬衫的中端档参考价" },
  { id: "cabbeen", name: "卡宾官网", kind: "品牌官网", url: "https://www.cabbeen.com/", usage: "核对设计师休闲外套、卫衣、衬衫与工装裤的中端档参考价" },
  { id: "bosideng", name: "波司登官网", kind: "品牌官网", url: "https://www.bosideng.com/", usage: "核对羽绒服、轻薄羽绒服、棉服与羽绒马甲的中端档参考价" },
  { id: "columbia", name: "哥伦比亚中国官网", kind: "品牌官网", url: "https://www.columbiasportswear.com.cn/", usage: "核对冲锋衣、抓绒衣、软壳与速干裤的中端档参考价" },
  { id: "kailas", name: "凯乐石官网", kind: "品牌官网", url: "https://www.kailas.com.cn/", usage: "核对冲锋衣、软壳、抓绒与速干裤的中端档参考价" },
  { id: "nike", name: "Nike 中国官网", kind: "品牌官网", url: "https://www.nike.com.cn/", usage: "核对速干 T 恤、连帽卫衣、运动裤与束脚裤的中端档参考价" },
  { id: "adidas", name: "adidas 中国官网", kind: "品牌官网", url: "https://www.adidas.com.cn/", usage: "核对三条纹卫衣、运动裤与速干 T 恤的中端档参考价" },
  { id: "newbalance", name: "New Balance 中国官网", kind: "品牌官网", url: "https://www.newbalance.com.cn/", usage: "核对运动卫衣、运动短裤与速干上衣的中端档参考价" },
  { id: "underarmour", name: "Under Armour 中国官网", kind: "品牌官网", url: "https://www.underarmour.cn/", usage: "核对训练速干 T 恤、卫衣与运动裤的中端档参考价" },
  { id: "fila", name: "FILA 中国官网", kind: "品牌官网", url: "https://www.fila.cn/", usage: "核对运动 Polo、卫衣、防晒衣与高尔夫裤的中端档参考价" },
  { id: "levis", name: "Levi's 中国官网", kind: "品牌官网", url: "https://www.levi.com.cn/", usage: "核对 501 / 511 牛仔裤、原色丹宁、牛仔夹克与牛仔衬衫的中端档参考价" },
  { id: "lacoste", name: "LACOSTE 中国官网", kind: "品牌官网", url: "https://www.lacoste.com/", usage: "核对珠地 Polo、针织衫、亚麻衬衫与休闲裤的中端档参考价" },
  { id: "tommy", name: "Tommy Hilfiger 官网", kind: "品牌官网", url: "https://www.tommy.com/", usage: "核对美式学院风 Polo、衬衫、卫衣与休闲裤的中端档参考价" },
  { id: "champion", name: "Champion 官网", kind: "品牌官网", url: "https://www.champion.com/", usage: "核对 Reverse Weave 卫衣、圆领卫衣与束脚裤的中端档参考价" },
  { id: "muji", name: "MUJI 中国官网", kind: "品牌官网", url: "https://www.muji.com.cn/", usage: "核对亚麻衬衫、亚麻裤、针织衫与基础款的中端档参考价" },
  { id: "icicle", name: "之禾 ICICLE 官网", kind: "品牌官网", url: "https://www.icicle.com.cn/", usage: "核对羊毛 / 羊绒大衣、双面呢、羊绒衫与亚麻单品的高端档参考价" },
  { id: "biemlofen", name: "比音勒芬官网", kind: "品牌官网", url: "https://www.biemlofen.com/", usage: "核对高尔夫 Polo、T 恤、外套与高尔夫裤的高端档参考价" },
  { id: "descente", name: "DESCENTE 官网", kind: "品牌官网", url: "https://www.descente.com/", usage: "核对羽绒服、滑雪服、软壳、冲锋衣与运动裤的高端档参考价" },
  { id: "salomon", name: "Salomon 官网", kind: "品牌官网", url: "https://www.salomon.com/", usage: "核对越野跑与户外硬壳、软壳、速干单品的高端档参考价" },
  { id: "tmall", name: "天猫", kind: "综合电商", url: "https://www.tmall.com/", usage: "检索品牌旗舰店日常标价与到手价" },
  { id: "jd", name: "京东", kind: "综合电商", url: "https://www.jd.com/", usage: "检索品牌自营与旗舰店日常价、会员价" },
  { id: "vip", name: "唯品会", kind: "品牌特卖", url: "https://www.vip.com/", usage: "检索品牌特卖与过季款日常折扣价" },
  { id: "dewu", name: "得物", kind: "潮流交易", url: "https://www.dewu.com/", usage: "检索热门款与设计师单品的成交价" },
  { id: "shihuo", name: "识货", kind: "比价平台", url: "https://www.shihuo.cn/", usage: "核对同款在不同渠道的价差" },
  { id: "smzdm", name: "什么值得买", kind: "导购社区", url: "https://www.smzdm.com/", usage: "参考近 3 个月用户爆料的日常好价" },
  { id: "zol", name: "中关村在线", kind: "导购比价", url: "https://price.zol.com.cn/", usage: "参考公开商品页的到手价与低至价摘要" },
  { id: "douyin", name: "抖音商城", kind: "直播电商", url: "https://www.douyin.com/", usage: "补充品牌自播与商城日常价样本" },
];

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(
  SOURCES.map((source) => [source.id, source]),
);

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
    zh: "京东品牌旗舰店",
    channel: "电商渠道",
    coverage: "近 3 个月自营与品牌旗舰店日常价、会员价",
    usage: "与天猫样本交叉核对，减少单渠道偏差",
    weight: "交叉验证",
  },
  {
    id: "outlet",
    name: "Vipshop & Outlet",
    zh: "唯品会 / 奥莱频道",
    channel: "折扣渠道",
    coverage: "近 3 个月过季款、奥莱款与常驻折扣价（不含短期大促）",
    usage: "校准入门与中端档的日常到手价",
    weight: "折扣校准",
  },
  {
    id: "dewu",
    name: "Dewu",
    zh: "得物",
    channel: "潮流交易",
    coverage: "近 3 个月热门鞋款、腕表与设计师单品的常见成交价",
    usage: "校验热门款溢价与二级市场价格",
    weight: "溢价校验",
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

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(
  SOURCES.map((source) => [source.id, source]),
);

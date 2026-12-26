/**
 * Sample channels used when curating the reference ranges.
 * These are source *types* for desk research, not live price feeds.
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

export const DATA_AS_OF = "2026.12";

export const SAMPLE_SOURCES: SampleSource[] = [
  {
    id: "official",
    name: "Brand Official",
    zh: "品牌官网 / 官方小程序",
    channel: "官方渠道",
    coverage: "参考品牌的官方定价、产品线与吊牌价",
    usage: "确认产品线归属、官方原价与在售状态",
    weight: "基准锚点",
  },
  {
    id: "tmall",
    name: "Tmall Flagship",
    zh: "天猫品牌旗舰店",
    channel: "电商渠道",
    coverage: "国内在售款的日常标价与满减后成交价",
    usage: "采集常见成交区间，剔除临时大促与限量款",
    weight: "主力样本",
  },
  {
    id: "jd",
    name: "JD Flagship",
    zh: "京东品牌旗舰店",
    channel: "电商渠道",
    coverage: "自营与品牌旗舰店日常价、PLUS 会员价",
    usage: "与天猫样本交叉核对，减少单渠道偏差",
    weight: "交叉验证",
  },
  {
    id: "outlet",
    name: "Vipshop & Outlet",
    zh: "唯品会 / 奥莱频道",
    channel: "折扣渠道",
    coverage: "过季款、奥莱款与常规折扣价",
    usage: "校准入门与中端档的常见到手价",
    weight: "折扣校准",
  },
  {
    id: "dewu",
    name: "Dewu",
    zh: "得物",
    channel: "潮流交易",
    coverage: "热门鞋款、腕表与设计师单品的成交价",
    usage: "校验热门款溢价与二级市场价格",
    weight: "溢价校验",
  },
  {
    id: "offline",
    name: "Stores & Department Stores",
    zh: "线下百货 / 品牌门店 / 奥莱",
    channel: "线下渠道",
    coverage: "东莞、广州、深圳、香港、上海等样本城市",
    usage: "观察本地折扣力度、门店结构与成交习惯",
    weight: "城市系数依据",
  },
  {
    id: "overseas",
    name: "Overseas & FX",
    zh: "海外官网与汇率折算",
    channel: "跨境渠道",
    coverage: "香港、日本、欧美官网价格与 2026.12 参考汇率",
    usage: "折算人民币后校准香港与跨境价差",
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

import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRANDS, BRANDS_BY_TIER } from "@/data/brands";
import { CITIES } from "@/data/cities";
import { PRODUCTS } from "@/data/catalog";
import {
  CAMPAIGNS,
  CATEGORY_DISCOUNT_SENSITIVITY,
  QUARTERS,
  SEASONS,
  SEASON_FACTORS,
} from "@/data/seasons";
import {
  LATEST_SNAPSHOT,
  formatSnapshotDate,
  formatSnapshotTime,
} from "@/data/snapshots";
import { DATA_AS_OF, SAMPLE_SOURCES } from "@/data/sources";
import { TIER_LIST, TIER_ORDER } from "@/data/tiers";
import type { ProductSeason, TierId } from "@/data/types";
import type { PriceScenario } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const OFFER_COUNT = PRODUCTS.reduce(
  (sum, product) =>
    sum + TIER_ORDER.reduce((n, tier) => n + product.offers[tier].length, 0),
  0,
);

const SNAPSHOT_DATE = formatSnapshotDate(LATEST_SNAPSHOT.crawledAt);

const METHOD_ITEMS = [
  {
    index: "01",
    title: "价格口径",
    body: "品牌官方渠道与主流零售渠道的常规成交价区间，含常规折扣与奥莱；不含限量款、二手、代购、灰色市场。区间为全国基准，未叠加城市、季节与活动系数。",
  },
  {
    index: "02",
    title: "档次划分",
    body: "按品牌定位与主力产品线划分，而非按单件价格划线。同一品牌的不同产品线可能跨档，因此相邻档次的价格带会重叠。",
  },
  {
    index: "03",
    title: "城市系数",
    body: `以 ${CITIES.length} 座样本城市各档次均值 = 1.00 归一；城市系数只反映同一档次在不同城市的终端价差，与季节、活动相互独立。`,
  },
  {
    index: "04",
    title: "季度与活动",
    body: "季节系数按商品应季 / 反季需求估算（如秋冬款 Q4 为 1.00×、Q3 反季约 0.72×）；活动系数取自日常价、季末清仓、618、双11、双12、年货节的典型到手折扣，再按品类折扣敏感度调整——腕表、正装折扣明显更浅。",
  },
  {
    index: "05",
    title: "季度抓取与局限",
    body: `每季度由 Cloudflare Workers 定时抓取苏宁易购公开搜索页的在售样本并写入 D1；页面附带最近一期快照（${LATEST_SNAPSHOT.label}，${SNAPSHOT_DATE}，${LATEST_SNAPSHOT.samples} 条在售样本）。抓取样本以国产与大众品牌为主，用于对照真实在售价，不替代品牌参考区间，也不是实时报价。`,
  },
];

const EVIDENCE_TAGS = [
  "品牌官网",
  "天猫 / 京东旗舰店",
  "唯品会 / 奥莱",
  "得物",
  "线下门店 / 百货",
  "海外官网 / 汇率",
  "季度公开抓取样本",
];

const PIPELINE_STEPS = [
  { index: "01", title: "Cron 定时", body: "每季度首月 1 日 02:00 UTC（北京时间 10:00）触发 Worker" },
  { index: "02", title: "抓取", body: "苏宁易购公开搜索页商品列表 + 价格接口，单关键词最多 20 条" },
  { index: "03", title: "写入 D1", body: "price_samples 存原始样本，snapshots 存季度快照" },
  { index: "04", title: "读取", body: "GET /api/snapshots/latest；本地 npm run crawl 生成同结构 JSON" },
];

const CATEGORY_LABELS = {
  outerwear: "外套",
  tops: "上装",
  bottoms: "裤装",
  footwear: "鞋履",
  accessories: "配饰",
  underwear: "内衣家居",
  formal: "正装",
  watches: "腕表",
  sport: "运动户外",
} as const;

const SENSITIVITY_TEXT = (
  Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>
)
  .map((key) => `${CATEGORY_LABELS[key]} ${CATEGORY_DISCOUNT_SENSITIVITY[key]}`)
  .join(" / ");

const SEASON_ROWS: ProductSeason[] = ["aw", "ss", "mid", "all"];

function FAQ_ITEMS() {
  return [
    {
      value: "faq-overlap",
      question: "为什么相邻档次的价格带会重叠？",
      answer:
        "档次按品牌定位与主力产品线划分，而不是按单件价格划线。同一品牌的不同产品线可能跨档，高端品牌的入门线（如 T恤、配饰）也可能与中端品牌的主力款价格重叠；入门品牌的旗舰款也可能接近中端。比较时看「中位价」更能代表典型水平，价格带则告诉你上下限。",
    },
    {
      value: "faq-dongguan",
      question: "东莞为什么在入门与中端更便宜？",
      answer:
        "东莞及珠三角大众品牌门店密集、竞争充分，商场与奥莱促销频繁；本地服装产业带（如虎门）也提供了丰富的平价供给。因此东莞入门系数 0.91×、中端 0.92×，均为样本城市最低。高端品牌在东莞门店较少，实际成交更多流向深圳、广州与香港，本地系数接近全国基准。",
    },
    {
      value: "faq-factor",
      question: "城市系数是怎么算出来的？",
      answer:
        "先按同一品类、同一档次的代表品牌常见成交价，估算各城市相对全国基准的终端价格水平；再对 10 座样本城市按档次归一，使均值等于 1.00。它是基于公开零售信息的参考估算，不是统计调查，也不代表某一款商品的实时标价。",
    },
    {
      value: "faq-scenario",
      question: "季度和活动折扣是怎么估算的？",
      answer:
        "季节系数按商品季节类型（秋冬 / 春夏 / 春秋 / 四季）与季度需求给出：例如秋冬款 Q4 应季为 1.00×，Q2、Q3 反季约 0.78×、0.72×。活动系数取自日常价、季末清仓、618、双11、双12、年货节的典型到手折扣，再按品类折扣敏感度缩放：服装接近平台平均力度，运动鞋履略浅，腕表与正装明显更浅。到手参考价 = 全国基准价 × 城市系数 × 季节系数 × 活动系数。",
    },
    {
      value: "faq-crawl",
      question: "季度抓取的数据怎么用？",
      answer: `每季度首月，Cloudflare Workers 定时任务抓取苏宁易购公开搜索页的在售商品与到手价，原始样本写入 D1，并生成季度快照（最近一期 ${LATEST_SNAPSHOT.label}，${SNAPSHOT_DATE} 抓取，共 ${LATEST_SNAPSHOT.samples} 条在售样本、${LATEST_SNAPSHOT.matchedSamples} 条命中参考品牌）。它反映的是大众渠道的真实在售价，可与上方品牌参考区间互相印证；样本量有限、以大众渠道为主，不代表全网价格。`,
    },
    {
      value: "faq-sources",
      question: "价格样本来自哪些数据源？",
      answer:
        "整理时参考 8 类样本渠道：品牌官网 / 官方小程序、天猫与京东品牌旗舰店、唯品会 / 奥莱频道、得物、线下百货与品牌门店、海外官网与汇率折算、公开财报与行业报告；此外每季度抓取苏宁易购公开在售样本作为对照。多渠道交叉核对后再给出区间，因此是参考估算而非某一平台的实时报价。",
    },
    {
      value: "faq-hk",
      question: "香港价格为什么随档次变化这么大？",
      answer:
        "香港免除部分税项并使用港币，按人民币折算后，高端档价格明显低于内地；大众档本身单价低、折扣差异小，所以与内地接近。实际价差会随汇率与品牌调价波动，本页按 2026 年 12 月的参考汇率水平折算。",
    },
    {
      value: "faq-realtime",
      question: "这些价格是实时抓取的吗？",
      answer: `页面主价格带是基于公开零售信息整理的参考估算（更新至 ${DATA_AS_OF}），不是实时报价；另附每季度抓取的公开在售样本快照（最近 ${SNAPSHOT_DATE}），用于对照真实在售价。下单前请以品牌官网、旗舰店或线下门店为准。`,
    },
  ];
}

export function SourcesSection({ scenario }: { scenario: PriceScenario }) {
  const faqItems = FAQ_ITEMS();
  return (
    <section
      id="sources"
      className="border-t border-ink/[0.08] bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Data & Sources"
          title={
            <>
              数据从哪来，
              <span className="text-camel">口径是什么</span>
            </>
          }
          description={`覆盖 ${PRODUCTS.length} 个细分品类、${TIER_LIST.length} 个价格档次、${BRANDS.length} 个参考品牌与 ${CITIES.length} 座样本城市，整理时参考 ${SAMPLE_SOURCES.length} 类样本渠道，并按季度抓取公开在售样本。先看口径，再看数字。`}
        />

        {/* ── Method cards ── */}
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {METHOD_ITEMS.map((item) => (
            <article
              key={item.index}
              className="rounded-[1.4rem] border border-ink/10 bg-card p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-serif text-[20px] italic leading-none text-camel">
                  {item.index}
                </span>
                <span className="h-px w-6 bg-ink/15" aria-hidden="true" />
                <h3 className="text-[14.5px] font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-[12.5px] leading-6 text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        {/* ── Scenario factor tables ── */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="min-w-0 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[18px] font-bold tracking-tight text-ink">
                季节系数表
              </h3>
              <span className="text-[11.5px] text-muted-foreground">
                商品季节类型 × 季度 · 1.00× 为应季常规价
              </span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[12px] sm:min-w-[300px]">
                <caption className="sr-only">
                  商品季节类型在四个季度的季节系数
                </caption>
                <thead>
                  <tr className="text-[11px] text-muted-foreground">
                    <th scope="col" className="pb-2 font-medium">
                      季节类型
                    </th>
                    {QUARTERS.map((quarter) => {
                      const active = quarter.id === scenario.quarter;
                      return (
                        <th
                          key={quarter.id}
                          scope="col"
                          className={cn(
                            "rounded-t-lg px-1 pb-2 text-center font-medium sm:px-2",
                            active && "bg-ink text-cream",
                          )}
                        >
                          {quarter.name}
                          <span
                            className={cn(
                              "hidden text-[10px] font-normal sm:ml-1 sm:inline",
                              active ? "text-cream/75" : "text-muted-foreground/80",
                            )}
                          >
                            {quarter.season}
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {SEASON_ROWS.map((seasonId) => {
                    const season = SEASONS[seasonId];
                    return (
                      <tr key={seasonId} className="border-t border-ink/[0.07]">
                        <th scope="row" className="py-2 pr-1 font-medium text-ink sm:pr-2">
                          {season.name}
                          <span className="ml-1.5 hidden font-serif text-[10.5px] font-normal italic text-muted-foreground sm:inline">
                            {season.en}
                          </span>
                        </th>
                        {QUARTERS.map((quarter) => {
                          const factor = SEASON_FACTORS[seasonId][quarter.id];
                          const active = quarter.id === scenario.quarter;
                          return (
                            <td
                              key={quarter.id}
                              className={cn(
                                "px-1 py-2 text-center tabular-nums sm:px-2",
                                active
                                  ? "bg-ink/[0.07] font-semibold text-ink"
                                  : factor < 1
                                    ? "text-ink/80"
                                    : "text-muted-foreground",
                              )}
                            >
                              {factor.toFixed(2)}×
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 border-t border-ink/[0.07] pt-3 text-[11px] leading-5 text-muted-foreground">
              低于 1.00× 表示反季或季末需求走弱，价格通常更松；四季款全年按 1.00×。高亮列为当前所选季度。
            </p>
          </div>

          <div className="min-w-0 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[18px] font-bold tracking-tight text-ink">
                活动系数表
              </h3>
              <span className="text-[11.5px] text-muted-foreground">
                典型到手折扣 × 档次（未计品类敏感度）
              </span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[12px] sm:min-w-[380px]">
                <caption className="sr-only">
                  各活动在三个档次的典型到手折扣系数
                </caption>
                <thead>
                  <tr className="text-[11px] text-muted-foreground">
                    <th scope="col" className="pb-2 font-medium">
                      活动
                    </th>
                    <th scope="col" className="hidden pb-2 font-medium sm:table-cell">
                      时间
                    </th>
                    {TIER_LIST.map((tier) => (
                      <th
                        key={tier.id}
                        scope="col"
                        className="px-2 pb-2 text-center font-medium"
                      >
                        {tier.short}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CAMPAIGNS.map((campaign) => {
                    const active = campaign.id === scenario.campaign;
                    return (
                      <tr
                        key={campaign.id}
                        className={cn(
                          "border-t border-ink/[0.07]",
                          active && "bg-ink text-cream",
                        )}
                      >
                        <th
                          scope="row"
                          className={cn(
                            "py-2 pr-2 font-medium",
                            active ? "rounded-l-lg pl-2 text-cream" : "text-ink",
                          )}
                        >
                          {campaign.name}
                        </th>
                        <td
                          className={cn(
                            "hidden py-2 pr-2 text-[11px] sm:table-cell",
                            active ? "text-cream/75" : "text-muted-foreground",
                          )}
                        >
                          {campaign.timing}
                        </td>
                        {TIER_ORDER.map((tier) => {
                          const factor = campaign.tierFactor[tier as TierId];
                          return (
                            <td
                              key={tier}
                              className={cn(
                                "px-2 py-2 text-center tabular-nums",
                                active
                                  ? "font-semibold text-cream"
                                  : factor < 1
                                    ? "text-ink/80"
                                    : "text-muted-foreground",
                              )}
                            >
                              {factor.toFixed(2)}×
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 border-t border-ink/[0.07] pt-3 text-[11px] leading-5 text-muted-foreground">
              实际活动系数 = 1 − (1 − 表中系数) × 品类折扣敏感度：{SENSITIVITY_TEXT}。例如双12 入门档服装为 0.72×，腕表则为{" "}
              {(1 - (1 - 0.72) * CATEGORY_DISCOUNT_SENSITIVITY.watches).toFixed(2)}×。高亮行为当前所选活动。
            </p>
          </div>
        </div>

        {/* ── Quarterly crawl snapshot ── */}
        <div className="mt-4 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="text-[19px] font-bold tracking-tight text-ink">
                  季度抓取快照
                </h3>
                <span className="text-[13px] font-medium text-muted-foreground">
                  {LATEST_SNAPSHOT.label} · {LATEST_SNAPSHOT.platformName}公开在售样本 ·
                  最近抓取 {SNAPSHOT_DATE}
                </span>
              </div>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted-foreground">
                每季度由 Cloudflare Workers 定时任务抓取苏宁易购公开搜索页的在售商品与到手价，原始样本写入 D1，并生成季度快照；上方「季度抓取样本」一行即来自该快照。
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground">
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">
                  {LATEST_SNAPSHOT.keywordsDone}/{LATEST_SNAPSHOT.keywords}
                </strong>{" "}
                关键词覆盖
              </span>
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">
                  {LATEST_SNAPSHOT.samples}
                </strong>{" "}
                条在售样本
              </span>
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">
                  {LATEST_SNAPSHOT.matchedSamples}
                </strong>{" "}
                条命中参考品牌
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-2xl border border-ink/[0.08] bg-background/45 p-4">
              <div className="text-[11px] font-semibold text-ink">
                抓取管线 · Cloudflare Workers + D1
              </div>
              <ol className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {PIPELINE_STEPS.map((step) => (
                  <li key={step.index} className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-[16px] italic leading-none text-camel">
                        {step.index}
                      </span>
                      <span className="text-[12px] font-semibold text-ink">
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-ink/[0.08] bg-background/45 p-4">
              <div className="text-[11px] font-semibold text-ink">样本口径</div>
              <ul className="mt-2.5 space-y-1.5 text-[11.5px] leading-5 text-muted-foreground">
                <li>
                  · 价格取「到手价」（领券后），无券时取易购价；仅统计有货商品。
                </li>
                <li>
                  · 品牌命中：标题包含参考品牌库中的中文名或英文名（≥3 字符），归入对应档次。
                </li>
                <li>
                  · 抓取时间 {formatSnapshotTime(LATEST_SNAPSHOT.crawledAt)}，城市代码{" "}
                  {LATEST_SNAPSHOT.cityCode}；样本以国产与大众品牌为主，不替代上方品牌参考区间。
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── Sample sources ── */}
        <div className="mt-4 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="text-[19px] font-bold tracking-tight text-ink">
                  样本数据源
                </h3>
                <span className="text-[13px] font-medium text-muted-foreground">
                  {SAMPLE_SOURCES.length} 类渠道 · 更新至 {DATA_AS_OF}
                </span>
              </div>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted-foreground">
                价格区间不是单一渠道的抓取结果，而是以下样本渠道交叉整理后的参考估算；「样本角色」表示该渠道在估算中的参考权重。
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground">
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">
                  {PRODUCTS.length}
                </strong>{" "}
                细分品类
              </span>
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">{OFFER_COUNT}</strong>{" "}
                条品牌报价
              </span>
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 tabular-nums">
                <strong className="font-semibold text-ink">{BRANDS.length}</strong>{" "}
                参考品牌
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {SAMPLE_SOURCES.map((source, index) => (
              <article
                key={source.id}
                className="flex flex-col rounded-2xl border border-ink/[0.08] bg-background/45 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-[18px] italic leading-none text-camel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-ink/10 bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {source.channel}
                  </span>
                </div>
                <h4 className="mt-3 text-[14px] font-bold leading-snug tracking-tight text-ink">
                  {source.zh}
                </h4>
                <div className="mt-0.5 font-serif text-[12px] italic text-muted-foreground">
                  {source.name}
                </div>
                <p className="mt-2.5 text-[12px] leading-5 text-muted-foreground">
                  {source.coverage}
                </p>
                <p className="mt-2 text-[11.5px] leading-5 text-ink/70">
                  {source.usage}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink/[0.07] pt-3 text-[10.5px]">
                  <span className="text-muted-foreground">样本角色</span>
                  <span className="font-semibold text-camel">
                    {source.weight}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-[11px] leading-5 text-muted-foreground/85">
            说明：以上为整理价格区间时参考的渠道类型与样本角色，不是实时抓取接口；不同渠道的促销节奏、地区库存与汇率会带来偏差，页面数字用于横向比较而非精确报价。品类示意图取自公开网络商品图片，仅作品类示例，版权归原品牌与发布方所有。
          </p>
        </div>

        {/* ── Brand directory ── */}
        <div className="mt-4 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="text-[19px] font-bold tracking-tight text-ink">
                参考品牌库
                <span className="ml-2 text-[13px] font-medium text-muted-foreground">
                  {BRANDS.length} 个品牌 · 按主定位分档
                </span>
              </h3>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted-foreground">
                国内与国外品牌兼收，价格区间参考各品牌官方渠道与公开零售信息。点击品牌名可访问官网或旗舰店进一步核对，部分链接为全球站。
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EVIDENCE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/10 bg-background px-2.5 py-1 text-[10.5px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 columns-1 gap-4 md:columns-2">
            {TIER_LIST.map((tier) => {
              const brands = BRANDS_BY_TIER[tier.id];
              return (
                <div
                  key={tier.id}
                  className="mb-4 break-inside-avoid rounded-2xl border border-ink/[0.08] bg-background/45 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      <h4 className="text-[14px] font-bold tracking-tight text-ink">
                        {tier.name}
                      </h4>
                      <span className="font-serif text-[12px] italic text-muted-foreground">
                        {tier.en}
                      </span>
                    </div>
                    <span className="text-[11px] tabular-nums text-muted-foreground">
                      {brands.length} 个品牌
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-muted-foreground">
                    {tier.tagline}。
                  </p>

                  <ul className="mt-3 grid gap-x-4 gap-y-0.5 sm:grid-cols-2">
                    {brands.map((brand) => {
                      const primary =
                        brand.zh !== brand.name ? brand.zh : brand.name;
                      const secondary =
                        brand.zh !== brand.name ? brand.name : "";
                      return (
                        <li key={brand.id}>
                          <a
                            href={brand.site}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${primary} ${secondary} · ${brand.note}`}
                            className="group flex items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors hover:bg-ink/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span className="min-w-0 truncate font-medium text-ink">
                              {primary}
                              {secondary ? (
                                <span className="ml-1.5 font-normal text-muted-foreground">
                                  {secondary}
                                </span>
                              ) : null}
                            </span>
                            <span className="flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground">
                              {brand.origin}
                              <ExternalLink
                                className="size-2.5 opacity-0 transition-opacity group-hover:opacity-70"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div
          id="faq"
          className="mt-10 grid scroll-mt-24 gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-start"
        >
          <div>
            <div className="font-serif text-[15px] italic text-camel">FAQ</div>
            <h3 className="mt-2 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
              几个常见问题
            </h3>
            <p className="mt-3 max-w-sm text-[13px] leading-6 text-muted-foreground">
              关于价格口径、城市系数、季度活动与东莞的读法。如果只想快速查价，可以直接回到上方选择品类与城市。
            </p>
            <a
              href="#explorer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-card px-4 py-2 text-[12px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              回到查价
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-overlap"
            className="rounded-[1.5rem] border border-ink/10 bg-card px-5 sm:px-6"
          >
            {faqItems.map((item) => (
              <AccordionItem
                key={item.value}
                value={item.value}
                className="border-ink/[0.08]"
              >
                <AccordionTrigger className="py-4 text-[13.5px] font-semibold text-ink hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-[12.5px] leading-6 text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

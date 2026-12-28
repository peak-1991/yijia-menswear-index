import { ExternalLink, Info, ListChecks } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRANDS, DONGGUAN_BRANDS } from "@/data/brands";
import { PRODUCTS } from "@/data/catalog";
import { CITIES } from "@/data/cities";
import {
  DATA_AS_OF,
  DATA_ACCESSED,
  SAMPLE_SOURCES,
  SOURCES,
} from "@/data/sources";
import { STORES } from "@/data/stores";
import { TIER_LIST } from "@/data/tiers";
import { VENUES } from "@/data/venues";

const city = CITIES[0];
const TIER_KEYS = ["entry", "mid", "premium"] as const;
const OFFER_COUNT = PRODUCTS.reduce(
  (sum, product) =>
    sum +
    TIER_KEYS.reduce((tierSum, tier) => tierSum + (product.offers[tier]?.length ?? 0), 0),
  0,
);
const COVERED_TIERS = PRODUCTS.reduce(
  (sum, product) =>
    sum + TIER_KEYS.filter((tier) => (product.offers[tier]?.length ?? 0) > 0).length,
  0,
);
const FULLY_COVERED = PRODUCTS.filter((product) =>
  TIER_KEYS.every((tier) => (product.offers[tier]?.length ?? 0) > 0),
).length;
const PRESENT_COUNT = DONGGUAN_BRANDS.filter((brand) => brand.scope === "present").length;
const LOCAL_COUNT = DONGGUAN_BRANDS.filter((brand) => brand.scope === "local").length;

const STEPS = [
  {
    title: "先认本地品牌",
    body: "从品牌官网、行业媒体品牌库、公开百科与政府公开信息出发，核对东莞本地男装 / 男鞋品牌的创立年份、运营主体、地址与男装业务。",
  },
  {
    title: "再跑东莞地图",
    body: `对本地品牌与候选参考品牌逐个在 360 地图检索东莞范围内的门店 POI，记录门店名、所在商场、楼层铺位、路段与所属镇街，再用 OpenStreetMap 核对部分商场。目前核实到 ${DONGGUAN_BRANDS.length} 个东莞真实品牌：本地 ${LOCAL_COUNT} 个 + 在莞有门店 ${PRESENT_COUNT} 个。`,
  },
  {
    title: "剔除不确定项",
    body: "只保留能确认销售男装的品牌与门店：女装、童装专门店（如太平鸟女装门店）直接剔除；同名但不同业的商户（酒店、工厂、电梯公司等）与无法确认的门店一律不计入。",
  },
  {
    title: "把真实信息接回查价",
    body: `查价模块只采用这 ${DONGGUAN_BRANDS.length} 个东莞真实品牌里的公开零售参考报价，共 ${OFFER_COUNT} 条；每条报价都带「东莞本地」或「东莞有店」标记，可到下方门店清单核对。没有东莞门店的品牌不进入任何报价；某档暂无东莞在售样本时显示「暂无参考」，不拿外地品牌充数。`,
  },
];

const FAQS = [
  {
    q: "参考价和东莞门店的实际价格是什么关系？",
    a: `参考价是按在东莞有已核实门店的品牌近 3 个月的公开零售价格区间整理的估算（更新至 ${DATA_AS_OF}），再乘东莞城市系数，用来判断一个品类在入门 / 中端 / 高端各档大概落在什么价位。东莞各门店执行品牌定价，但商场满减、店庆、会员价与奥莱折扣各不相同，实际成交可能高于或低于参考带，请以门店吊牌与品牌官方渠道为准。`,
  },
  {
    q: "为什么有的档位显示「暂无参考」？",
    a: `所有 ${PRODUCTS.length} 个男装品类（外套 / 上装 / 裤装）都在，品类查价照常可用。但参考报价只取东莞有已核实门店的品牌：目前 ${PRODUCTS.length} 个品类的 ${PRODUCTS.length * TIER_KEYS.length} 个档位中，有 ${COVERED_TIERS} 个档位能匹配到东莞有店品牌的公开参考报价（${FULLY_COVERED} 个品类三档齐全），其余 ${PRODUCTS.length * TIER_KEYS.length - COVERED_TIERS} 个档位暂无样本。东莞没有核实到对应品牌的线下门店时，我们宁可标注「暂无参考」，也不拿未在东莞开店的外地品牌或编造的价格来凑三档。`,
  },
  {
    q: `参考品牌库里的 ${BRANDS.length} 个品牌都会出现在报价里吗？`,
    a: `不会。品牌库 ${BRANDS.length} 个成员里，只有 ${DONGGUAN_BRANDS.length} 个是东莞真实品牌（本地 ${LOCAL_COUNT} 个 + 在莞有门店 ${PRESENT_COUNT} 个）。其余 ${BRANDS.length - DONGGUAN_BRANDS.length} 个只保留为原始品牌资料，用于说明参考口径的来源，不出现在任何查价报价里，也不代表东莞有售。`,
  },
  {
    q: "「东莞有店」是怎么确认的？",
    a: `我们逐个品牌在 360 地图检索东莞范围内的门店 POI，记录名称、商场 / 楼层铺位与地址，并剔除同名不同业的商户。目前共 ${STORES.length} 条门店记录（含本地品牌以纯的 1 条），覆盖 ${new Set(STORES.map((s) => s.town)).size} 个镇街与园区。POI 是地图上的商户登记，不代表实时营业状态；同一个品牌在不同地图上的收录也可能不一致。`,
  },
  {
    q: "小红书、微博、微信公众号上的价格内容有用吗？",
    a: `这些渠道可以找到不少个人分享的到手价、商场活动与奥莱折扣，适合作为你自己的比价线索。但相关平台普遍需要登录、限制自动访问，内容也以单次活动与个人叠券价为主，波动大、样本口径不一，难以作为 ${PRODUCTS.length} 个品类三档参考价的可复核基准，因此没有把它们写成统一报价。站内的价格带仍以近 3 个月公开零售参考区间为主，社交平台内容建议只作下单前的补充核对。`,
  },
  {
    q: "价格带里的东莞城市系数怎么用？还看季度和活动吗？",
    a: `到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数，只看这一个系数：入门 ${city.factors.entry} / 中端 ${city.factors.mid} / 高端 ${city.factors.premium}。东莞大众供给充足、奥莱与商场折扣频繁，入门与中端低于公开零售参考基准，高端门店较少、接近基准。季度（应季 / 反季）与 618、双11、双12、年货节等活动折扣都已从公式中移除，不再叠加计算；如果你在门店遇到大促，请以现场吊牌和平台实时到手价为准。`,
  },
  {
    q: "为什么只收男装？女装、童装品牌呢？",
    a: `本站只服务男士穿搭采购：${PRODUCTS.length} 个细分品类全部是男装外套 / 上装 / 裤装。以女装为主营的品牌、只开女装线门店的品牌（例如地图上只检索到女装门店的太平鸟）都不收录；同时经营男女装的品牌（如优衣库、GAP、URBAN REVIVO）只介绍其男装线，门店也必须是能买到男装的门店。本地品牌里，以纯只取男装业务，旗下童装品牌不展开。`,
  },
  {
    q: "东莞本地男装品牌为什么只有 4 个？",
    a: "我们按「东莞土生土长、有公开可核实资料、主营或明确包含男装 / 男鞋」三个条件筛选。以纯、松鹰、依米奴、新虎威都能找到公司主体、创立年份与虎门地址；一些以女装或休闲装为主、男装线不明确的东莞品牌没有纳入。这不是东莞的全部，只是目前能核实的一批。",
  },
  {
    q: "地图上能搜到，去了却关门或搬走了怎么办？",
    a: "这种情况可能出现：地图 POI 更新有滞后，商场铺位也会调整。建议出发前用品牌官网的门店查询、官方小程序或地图实时营业状态再确认一次；如果发现地址已变化，以品牌官方信息为准。",
  },
];

export function SourcesSection() {
  return (
    <section
      id="sources"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Sources & Method"
          title={
            <>
              价格参考与东莞真实信息，
              <span className="text-camel">口径分开说</span>
            </>
          }
          description={`查价只用东莞有已核实门店品牌近 3 个月的公开零售参考价，再按东莞城市系数折算，不叠加季度与活动折扣；东莞的品牌、市场、商场与门店则逐条来自官网、公开资料与地图 POI。目前整理 ${PRODUCTS.length} 个男装品类、${OFFER_COUNT} 条参考报价（${COVERED_TIERS}/${PRODUCTS.length * TIER_KEYS.length} 个档位有样本）、${BRANDS.length} 个品牌库成员（其中 ${DONGGUAN_BRANDS.length} 个东莞真实品牌）、${VENUES.length} 个场所与 ${STORES.length} 条门店记录。`}
        />

        {/* ── 价格参考口径 ── */}
        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-card shadow-[0_26px_55px_-48px_rgba(30,27,23,0.6)]">
          <div className="border-b border-ink/10 bg-ink px-6 py-5 text-cream sm:px-8">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream-muted">
              Price Reference Formula
            </p>
            <p className="mt-2 text-[17px] font-bold leading-relaxed sm:text-[19px]">
              到手参考价 =
              <span className="text-camel-bright"> 近 3 个月公开零售参考价 </span>
              × <span className="text-camel-bright">{city.name}城市系数</span>
            </p>
            <p className="mt-1.5 text-[11.5px] text-cream-muted">
              不再应用季度（应季 / 反季）系数，也不叠加 618、双11、双12 等活动折扣。
            </p>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
            <div className="rounded-2xl border border-ink/10 bg-background/60 p-4">
              <p className="text-[12px] font-semibold text-camel">① 近 3 个月公开零售参考价</p>
              <p className="mt-2 text-[12.5px] leading-6 text-ink/80">
                {PRODUCTS.length} 个男装细分品类、{TIER_LIST.length} 个档次，按东莞有店品牌近 3 个月的公开零售价整理成区间（更新至 {DATA_AS_OF}），目前共 {OFFER_COUNT} 条报价。品牌库 {BRANDS.length} 个成员中，只有带「东莞本地 / 东莞有店」标记的 {DONGGUAN_BRANDS.length} 个东莞真实品牌进入报价；其余 {BRANDS.length - DONGGUAN_BRANDS.length} 个不作价格样本。
              </p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-background/60 p-4">
              <p className="text-[12px] font-semibold text-camel">② 东莞城市系数</p>
              <p className="mt-2 text-[12.5px] leading-6 text-ink/80">
                以公开零售参考价为 1.00，东莞为：入门{" "}
                <strong className="font-semibold text-ink">{city.factors.entry.toFixed(2)}</strong>
                、中端{" "}
                <strong className="font-semibold text-ink">{city.factors.mid.toFixed(2)}</strong>
                、高端{" "}
                <strong className="font-semibold text-ink">{city.factors.premium.toFixed(2)}</strong>
                。大众供给充足、奥莱与商场折扣频繁，入门与中端低于参考基准；高端门店较少，接近基准。系数只乘一次。
              </p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-background/60 p-4">
              <p className="text-[12px] font-semibold text-camel">③ 不计季度与活动折扣</p>
              <p className="mt-2 text-[12.5px] leading-6 text-ink/80">
                到手参考价不再按 Q1–Q4 应季 / 反季调整，也不叠加 618、双11、双12、年货节、季末清仓等活动系数。近 3 个月参考区间本身已按常见日常成交水平整理，用来判断日常大概值多少；单次大促叠券价请以门店 / 平台实时页面为准。
              </p>
            </div>
          </div>

          <div className="border-t border-ink/10 px-5 py-5 sm:px-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              参考样本渠道类型 · 近 3 个月口径 · 更新至 {DATA_AS_OF}
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {SAMPLE_SOURCES.map((source) => (
                <li key={source.id} className="text-[11.5px] leading-5">
                  <span className="font-semibold text-ink/85">{source.zh}</span>
                  <span className="mx-1.5 text-ink/20">·</span>
                  <span className="text-muted-foreground">{source.usage}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <h3 className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.02em] text-ink">
              <ListChecks className="size-4 text-camel" aria-hidden="true" />
              东莞真实信息怎么来
            </h3>
            <ol className="mt-4 space-y-3">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-3.5 rounded-2xl border border-ink/10 bg-card p-4"
                >
                  <span className="font-serif text-[19px] italic leading-none text-camel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-[1.5rem] border border-camel/20 bg-camel-soft/35 p-5">
              <p className="text-[13px] font-semibold text-ink">一句话口径</p>
              <p className="mt-2 text-[12.5px] leading-6 text-ink/80">
                价格带只取东莞有店品牌的公开零售参考，是估算，用来判断档次与入手时机；品牌、门店、商场与市场是逐条核实的东莞信息，用来决定去哪里买。两者用「东莞本地 / 东莞有店」标记关联；东莞暂无门店的品牌不进报价，缺样本的档位如实标注「暂无参考」。
              </p>
              <p className="mt-2.5 flex items-start gap-1.5 text-[11.5px] leading-5 text-muted-foreground">
                <Info className="mt-0.5 size-3.5 shrink-0 text-camel" aria-hidden="true" />
                本站与文中品牌、商场、市场无隶属或合作关系，品牌名称与商标归各自权利人所有。
              </p>
            </div>
          </div>

          <div>
            <h3 className="flex flex-wrap items-baseline gap-x-2 text-[17px] font-bold tracking-[-0.02em] text-ink">
              东莞真实信息来源
              <span className="text-[11.5px] font-medium text-muted-foreground">
                共 {SOURCES.length} 类 · 检索日期 {DATA_ACCESSED}
              </span>
            </h3>
            <ul className="mt-4 space-y-3">
              {SOURCES.map((source) => (
                <li
                  key={source.id}
                  className="rounded-2xl border border-ink/10 bg-card p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold leading-5 text-ink">
                        {source.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {source.kind} · 访问日期 {source.accessed}
                      </p>
                    </div>
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/10 bg-background/70 px-2.5 py-1 text-[10.5px] font-medium text-camel transition-colors hover:border-camel/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        来源链接
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="shrink-0 rounded-full border border-ink/10 bg-background/70 px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground">
                        无长期链接
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[12px] leading-6 text-ink/75">
                    {source.usage}
                  </p>
                  {source.note ? (
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                      备注：{source.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-[17px] font-bold tracking-[-0.02em] text-ink">
            常见问题
          </h3>
          <Accordion
            type="single"
            collapsible
            className="mt-3 rounded-[1.6rem] border border-ink/10 bg-card px-5 sm:px-6"
          >
            {FAQS.map((item, index) => (
              <AccordionItem
                key={item.q}
                value={`faq-${index}`}
                className="border-ink/10"
              >
                <AccordionTrigger className="py-4 text-left text-[13.5px] font-semibold text-ink hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-[12.5px] leading-6 text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

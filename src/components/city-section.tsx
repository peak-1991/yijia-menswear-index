"use client";

import { MapPin, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CITIES, CITY_MAP, getCityAverageFactor } from "@/data/cities";
import { CAMPAIGN_MAP, QUARTER_MAP } from "@/data/seasons";
import { TIERS, TIER_LIST } from "@/data/tiers";
import type { City, CityId, Product } from "@/data/types";
import {
  FACTOR_BANDS,
  compareFactors,
  formatFactor,
  formatRange,
  getFactorBand,
  type FactorDelta,
  type ItemPricing,
  type PriceScenario,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

function compactDelta(delta: FactorDelta): string {
  if (delta.direction === "same") return "基本持平";
  return `${delta.direction === "lower" ? "低" : "高"} ${delta.pct}%`;
}

interface CitySectionProps {
  city: City;
  item: Product;
  pricing: ItemPricing;
  scenario: PriceScenario;
  onCityChange: (cityId: CityId) => void;
}

export function CitySection({
  city,
  item,
  pricing,
  scenario,
  onCityChange,
}: CitySectionProps) {
  const quarter = QUARTER_MAP[scenario.quarter];
  const campaign = CAMPAIGN_MAP[scenario.campaign];
  const dongguan = CITY_MAP.dongguan;
  const shanghai = CITY_MAP.shanghai;
  const hongkong = CITY_MAP.hongkong;

  const entryVsShanghai = compareFactors(
    dongguan.factors.entry,
    shanghai.factors.entry,
  );
  const premiumVsShanghai = compareFactors(
    dongguan.factors.premium,
    shanghai.factors.premium,
  );
  const luxuryVsShanghai = compareFactors(
    dongguan.factors.luxury,
    shanghai.factors.luxury,
  );
  const hkLuxuryVsDongguan = compareFactors(
    hongkong.factors.luxury,
    dongguan.factors.luxury,
  );

  const hkTitle =
    hkLuxuryVsDongguan.direction === "same"
      ? "奢侈档：香港与东莞基本持平"
      : `奢侈档：香港比东莞${hkLuxuryVsDongguan.text}`;

  const insights = [
    {
      index: "01",
      title: "东莞：入门与中端的价格洼地",
      body: `东莞入门 ${formatFactor(dongguan.factors.entry)}、中端 ${formatFactor(dongguan.factors.mid)}，均为 10 城最低；对比上海，入门档${entryVsShanghai.text}。本地大众档供给充足、商场与奥莱促销频繁是主要原因。`,
    },
    {
      index: "02",
      title: "越高档，城市之间的价差越小",
      body: `东莞对比上海：高端档${premiumVsShanghai.text}，奢侈档${luxuryVsShanghai.text}。越贵的衣服越值得跨城比价，但价差也更依赖汇率、库存与具体款式。`,
    },
    {
      index: "03",
      title: hkTitle,
      body: `按人民币折算，香港奢侈档系数 ${formatFactor(hongkong.factors.luxury)}，为 10 城最低；东莞为 ${formatFactor(dongguan.factors.luxury)}。大众档两地差距不大，不必为基础款专程跨境，高端与奢侈款才值得比价。`,
    },
  ];

  return (
    <section
      id="cities"
      className="relative border-t border-ink/[0.08] bg-paper-deep/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="City Factor"
          title={
            <>
              同一件衣服，在东莞和
              <span className="text-camel">上海差多少？</span>
            </>
          }
          description="城市系数衡量同一档次在同一城市的常见终端成交价差异。以 10 座样本城市各档次均值 = 1.00 归一：低于 1 说明当地更便宜，高于 1 说明更贵。"
        />

        <div className="mt-9 grid gap-4 lg:grid-cols-[1.5fr_0.9fr]">
          {/* ── Heatmap matrix ── */}
          <div className="min-w-0 rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-[18px] font-bold tracking-tight text-ink">
                  10 城 × 4 档 城市系数矩阵
                </h3>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  点击任意城市或色块，切换全页的当前城市
                </p>
              </div>
              <span className="rounded-full border border-ink/10 bg-background px-3 py-1.5 text-[11px] font-medium tabular-nums text-ink/75">
                当前：{city.name} · 四档均值 {formatFactor(getCityAverageFactor(city))}
              </span>
            </div>

            <div className="no-scrollbar mt-5 overflow-x-auto">
              <table className="w-full min-w-[272px] border-separate border-spacing-1 text-left sm:min-w-[560px]">
                <caption className="sr-only">
                  10 座城市在入门、中端、高端、奢侈四个档次的城市系数矩阵。点击城市或系数切换当前城市。
                </caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[64px] px-1 pb-1.5 text-[11px] font-medium text-muted-foreground sm:w-[128px] sm:px-2"
                    >
                      城市
                    </th>
                    {TIER_LIST.map((tier) => (
                      <th
                        key={tier.id}
                        scope="col"
                        className="px-0.5 pb-1.5 text-center text-[10.5px] font-medium text-muted-foreground sm:px-2 sm:text-[11px]"
                      >
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <span
                            className="hidden size-1.5 rounded-full sm:inline-block"
                            style={{ backgroundColor: tier.color }}
                            aria-hidden="true"
                          />
                          {tier.name}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CITIES.map((rowCity) => {
                    const selected = rowCity.id === city.id;
                    return (
                      <tr key={rowCity.id}>
                        <th scope="row" className="p-0 align-middle">
                          <button
                            type="button"
                            onClick={() => onCityChange(rowCity.id)}
                            aria-pressed={selected}
                            className={cn(
                              "flex min-h-[44px] w-full items-center justify-between gap-1 rounded-lg px-1.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFAF5] sm:min-h-[46px] sm:gap-2 sm:rounded-xl sm:px-3",
                              selected
                                ? "bg-ink text-cream"
                                : "bg-ink/[0.035] text-ink hover:bg-ink/[0.075]",
                            )}
                          >
                            <span className="flex min-w-0 items-baseline gap-1.5">
                              <span className="text-[12px] font-semibold sm:text-[13px]">
                                {rowCity.name}
                              </span>
                              <span
                                className={cn(
                                  "hidden text-[10px] sm:inline",
                                  selected
                                    ? "text-cream/55"
                                    : "text-muted-foreground/75",
                                )}
                              >
                                {rowCity.province}
                              </span>
                            </span>
                            {selected ? (
                              <span className="hidden shrink-0 rounded-full bg-cream/15 px-1.5 py-0.5 text-[9px] font-medium text-cream sm:inline">
                                当前
                              </span>
                            ) : null}
                          </button>
                        </th>
                        {TIER_LIST.map((tier) => {
                          const factor = rowCity.factors[tier.id];
                          const band = getFactorBand(factor);
                          return (
                            <td key={tier.id} className="p-0">
                              <button
                                type="button"
                                onClick={() => onCityChange(rowCity.id)}
                                aria-pressed={selected}
                                aria-label={`选择${rowCity.name}，${tier.name}系数 ${factor.toFixed(2)}，${band.label}`}
                                className={cn(
                                  "flex min-h-[44px] w-full items-center justify-center rounded-lg px-0.5 text-[11px] font-semibold tabular-nums transition-[filter,box-shadow] duration-150 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFAF5] sm:min-h-[46px] sm:rounded-xl sm:px-2 sm:text-[13px]",
                                  selected &&
                                    "ring-2 ring-ink ring-offset-1 ring-offset-[#FCFAF5] sm:ring-offset-2",
                                )}
                                style={{
                                  backgroundColor: band.bg,
                                  color: band.fg,
                                }}
                              >
                                {factor.toFixed(2)}×
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-5 border-t border-ink/[0.07] pt-4">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[10.5px] text-muted-foreground">
                <span className="font-semibold text-ink/70">色阶图例</span>
                {FACTOR_BANDS.map((band) => (
                  <span
                    key={band.key}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span
                      className="size-2.5 rounded-[3px]"
                      style={{ backgroundColor: band.bg }}
                      aria-hidden="true"
                    />
                    {band.label}
                    <span className="tabular-nums text-muted-foreground/75">
                      {band.rangeLabel}
                    </span>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-muted-foreground/85">
                系数 = 该城市该档次常见成交价 ÷ 全国基准（10 城均值）。冷色低于基准，暖色高于基准，灰色为基准；每个色块均直接标注数值，颜色仅作辅助。
              </p>
            </div>
          </div>

          {/* ── Selected city profile ── */}
          <aside
            className="flex min-w-0 flex-col rounded-[1.5rem] border border-ink/10 bg-card p-5 shadow-[0_20px_50px_-40px_rgba(30,27,23,0.45)] sm:p-6"
            aria-label={`${city.name}城市画像`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-serif text-[14px] italic text-camel">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {city.en}
                </div>
                <h3 className="mt-1.5 text-[24px] font-bold leading-tight tracking-tight text-ink">
                  {city.name}
                  <span className="ml-2 text-[13.5px] font-medium text-muted-foreground">
                    {city.tagline}
                  </span>
                </h3>
              </div>
              <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium text-cream">
                当前城市
              </span>
            </div>

            <p className="mt-3 text-[12.5px] leading-6 text-muted-foreground">
              {city.note}
            </p>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {pricing.tiers.map((tierPricing) => {
                const tier = TIERS[tierPricing.tier];
                const delta = compareFactors(tierPricing.factor, 1);
                const deltaLabel = compactDelta(delta);
                return (
                  <div
                    key={tierPricing.tier}
                    className="rounded-xl border border-ink/[0.08] bg-background/60 px-2.5 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      {tier.short}
                    </div>
                    <div className="mt-1.5 text-[18px] font-bold leading-none tabular-nums text-ink">
                      {formatFactor(tierPricing.factor)}
                    </div>
                    <div className="mt-1.5 text-[10px] leading-3 text-muted-foreground">
                      较基准{deltaLabel}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-ink/[0.08] bg-background/55 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink">
                  以「{item.name}」为例
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {city.name} · {quarter.name} {campaign.name}
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {pricing.tiers.map((tierPricing) => (
                  <div
                    key={tierPricing.tier}
                    className="flex items-center justify-between gap-3 text-[12px]"
                  >
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor: TIERS[tierPricing.tier].color,
                        }}
                        aria-hidden="true"
                      />
                      {TIERS[tierPricing.tier].short}
                    </span>
                    <span className="font-semibold tabular-nums text-ink">
                      {formatRange(tierPricing.range)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[10px] leading-4 text-muted-foreground">
                已含城市 × 季节 × 活动系数；切换上方季度或活动可看不同情景。
              </p>
            </div>

            <div className="mt-5">
              <div className="text-[11px] font-semibold text-ink">比价速记</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <Callout
                  label="入门档 vs 上海"
                  value={compactDelta(
                    compareFactors(city.factors.entry, shanghai.factors.entry),
                  )}
                />
                <Callout
                  label="奢侈档 vs 香港"
                  value={compactDelta(
                    compareFactors(
                      city.factors.luxury,
                      hongkong.factors.luxury,
                    ),
                  )}
                />
                <Callout
                  label="四档平均系数"
                  value={formatFactor(getCityAverageFactor(city))}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {city.areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-ink/10 bg-card px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="rounded-2xl bg-camel-soft/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                  <Sparkles className="size-3.5 text-camel" aria-hidden="true" />
                  入手建议
                </div>
                <p className="mt-1.5 text-[12.5px] leading-6 text-ink/75">
                  {city.tip}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Dongguan insights ── */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {insights.map((insight) => (
            <article
              key={insight.index}
              className="rounded-[1.4rem] border border-ink/10 bg-card p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-serif text-[19px] italic leading-none text-camel">
                  {insight.index}
                </span>
                <span className="h-px w-6 bg-ink/15" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  城市洞察
                </span>
              </div>
              <h3 className="mt-3 text-[15.5px] font-bold leading-snug tracking-tight text-ink">
                {insight.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-6 text-muted-foreground">
                {insight.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Callout({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ink/[0.045] px-2.5 py-2.5">
      <div className="text-[10px] leading-3.5 text-muted-foreground">
        {label}
      </div>
      <div className="mt-1.5 text-[13px] font-bold leading-tight text-ink">
        {value}
      </div>
    </div>
  );
}

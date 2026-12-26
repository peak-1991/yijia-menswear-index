"use client";

import { ArrowRight, Info, MapPin } from "lucide-react";
import { CitySelect, ItemSelect } from "@/components/selectors";
import { Button } from "@/components/ui/button";
import { BRANDS } from "@/data/brands";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { CITIES } from "@/data/cities";
import { CAMPAIGN_MAP, QUARTER_MAP, SEASONS } from "@/data/seasons";
import { TIERS, TIER_LIST } from "@/data/tiers";
import type { City, CityId, Product } from "@/data/types";
import {
  formatMultiple,
  formatRange,
  getLogAxis,
  logPosition,
  type ItemPricing,
  type PriceScenario,
} from "@/lib/pricing";

interface HeroProps {
  city: City;
  item: Product;
  pricing: ItemPricing;
  scenario: PriceScenario;
  onCityChange: (cityId: CityId) => void;
  onItemChange: (itemId: string) => void;
}

const STATS = [
  { value: String(PRODUCTS.length), label: "细分品类" },
  { value: String(TIER_LIST.length), label: "价格档次" },
  { value: String(BRANDS.length), label: "参考品牌" },
  { value: String(CITIES.length), label: "样本城市" },
];

export function Hero({
  city,
  item,
  pricing,
  scenario,
  onCityChange,
  onItemChange,
}: HeroProps) {
  const axis = getLogAxis(pricing.min, pricing.max);
  const factors = TIER_LIST.map((tier) => city.factors[tier.id]);
  const minFactor = Math.min(...factors);
  const maxFactor = Math.max(...factors);
  const quarter = QUARTER_MAP[scenario.quarter];
  const campaign = CAMPAIGN_MAP[scenario.campaign];
  const season = SEASONS[item.season];
  const priceLabel =
    campaign.id === "regular" ? "日常参考价" : `${campaign.name}到手参考价`;

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-32 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(201,150,100,0.3),transparent_66%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-[360px] rounded-full bg-[radial-gradient(circle,rgba(47,115,120,0.1),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-20">
        {/* ── Editorial intro ── */}
        <div className="animate-rise">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-card/75 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-[0_1px_0_rgba(30,27,23,0.03)]">
              <span className="size-1.5 rounded-full bg-camel" aria-hidden="true" />
              2026 冬季刊
            </span>
            <span className="font-serif text-[15px] italic text-camel">
              The Menswear Price Index
            </span>
          </div>

          <h1 className="mt-6 text-[2.55rem] font-extrabold leading-[1.1] tracking-[-0.045em] text-ink sm:text-[3.4rem] lg:text-[4.05rem]">
            男装的价格，
            <br />
            <span className="relative inline-block text-camel">
              差在哪一档
              <svg
                className="absolute -bottom-1.5 left-0 h-3 w-full text-camel-bright sm:-bottom-2"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5C58 3.5 132 2.5 297 6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            。
          </h1>

          <p className="mt-7 max-w-[34rem] text-pretty text-[15.5px] leading-8 text-muted-foreground sm:text-[16.5px]">
            从优衣库到 Brunello Cucinelli，把男装拆成 {CATEGORIES.length} 大类、
            {PRODUCTS.length} 个细分品类、{TIER_LIST.length} 个价格档次，再叠加东莞等{" "}
            {CITIES.length} 座城市的终端价差，以及季度与 618 / 双11 / 双12
            的折扣节奏。买之前，先知道它大概值多少。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="h-12 rounded-full bg-ink px-6 text-[14px] font-semibold text-cream hover:bg-ink-soft"
            >
              <a href="#explorer">
                开始查价
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-ink/15 bg-card/55 px-5 text-[14px] font-semibold text-ink hover:bg-card hover:text-ink"
            >
              <a href="#cities">
                <MapPin className="size-4 text-camel" aria-hidden="true" />
                查看东莞城市系数
              </a>
            </Button>
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <Info className="size-3.5 shrink-0" aria-hidden="true" />
            无需登录 · 数据更新至 2026.12 · 每季度自动抓取公开样本 · 参考估算，非实时报价
          </p>

          <dl className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-6 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-[11.5px] font-medium tracking-wide text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="text-[28px] font-bold leading-none tracking-[-0.03em] text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Live lookup card ── */}
        <div className="animate-rise animate-rise-delay-2 relative">
          <div
            className="absolute -inset-2.5 -z-0 rounded-[2rem] border border-ink/10 sm:-inset-3.5"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-5 text-cream shadow-[0_36px_70px_-32px_rgba(30,27,23,0.6)] ring-1 ring-white/10 sm:p-6">
            <div
              className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-camel/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 size-52 rounded-full bg-sage/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream-muted">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-camel-bright opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-camel-bright" />
                </span>
                即时查价
                <span className="text-cream/25">/</span>
                <span className="font-serif text-[13px] italic normal-case tracking-normal text-camel-bright">
                  Live Lookup
                </span>
              </div>
              <span
                className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium text-cream-muted"
                title={`${quarter.months} · ${quarter.note}`}
              >
                {quarter.name} {quarter.season} · {campaign.name}
              </span>
            </div>

            <div className="relative mt-5 grid gap-2.5 sm:grid-cols-[1.18fr_1fr]">
              <div>
                <label
                  htmlFor="hero-item"
                  className="mb-1.5 block text-[11px] font-medium text-cream-muted"
                >
                  选择品类
                </label>
                <ItemSelect
                  id="hero-item"
                  value={item.id}
                  onValueChange={onItemChange}
                  variant="dark"
                />
              </div>
              <div>
                <label
                  htmlFor="hero-city"
                  className="mb-1.5 block text-[11px] font-medium text-cream-muted"
                >
                  选择城市
                </label>
                <CitySelect
                  id="hero-city"
                  value={city.id}
                  onValueChange={onCityChange}
                  variant="dark"
                />
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-5">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h2 className="text-[26px] font-bold leading-tight tracking-tight text-cream">
                    {item.name}
                  </h2>
                  <span className="font-serif text-[12px] uppercase tracking-[0.16em] text-cream-muted">
                    {item.en}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] text-cream-muted">
                  {city.name} · {priceLabel} · {season.name}季节系数{" "}
                  {pricing.tiers[0].seasonFactor.toFixed(2)}× · 单位：{item.unit}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-camel-bright/25 bg-camel/15 px-2.5 py-1 text-[11px] font-medium text-camel-bright">
                {city.name} {minFactor.toFixed(2)}–{maxFactor.toFixed(2)}×
              </span>
            </div>

            <div className="relative mt-4 space-y-3.5">
              {pricing.tiers.map((tierPricing) => {
                const tier = TIERS[tierPricing.tier];
                const left = logPosition(tierPricing.range[0], axis.domain) * 100;
                const right = logPosition(tierPricing.range[1], axis.domain) * 100;
                const typical =
                  logPosition(tierPricing.typical, axis.domain) * 100;

                return (
                  <div
                    key={tierPricing.tier}
                    className="grid grid-cols-[44px_minmax(0,1fr)_118px] items-center gap-2.5 sm:grid-cols-[52px_minmax(0,1fr)_128px] sm:gap-3"
                  >
                    <span className="text-[12px] font-medium text-cream-muted">
                      {tier.short}
                    </span>
                    <div className="relative h-5">
                      <div
                        className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/[0.08]"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute top-1/2 h-[9px] -translate-y-1/2 rounded-[4px]"
                        style={{
                          left: `${left.toFixed(3)}%`,
                          width: `${Math.max(right - left, 1.5).toFixed(3)}%`,
                          backgroundColor: tier.darkColor,
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-cream"
                        style={{ left: `${typical.toFixed(3)}%` }}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-right text-[12px] font-semibold tabular-nums text-cream">
                      {formatRange(tierPricing.range)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="relative mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] text-cream-muted">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-5 rounded-[2px] bg-[linear-gradient(90deg,#8C5A36,#EBC79B)]"
                  aria-hidden="true"
                />
                价格带（低 → 高）
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="size-2 rounded-full border-2 border-ink bg-cream"
                  aria-hidden="true"
                />
                中位价
              </span>
              <span className="ml-auto hidden sm:inline">对数刻度</span>
            </div>

            <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3.5">
              <div>
                <p className="text-[11px] text-cream-muted">
                  入门 → 奢侈 · 中位价差
                </p>
                <p className="mt-0.5 text-[22px] font-bold leading-none tracking-tight text-cream">
                  {formatMultiple(pricing.spread)}
                </p>
              </div>
              <Button
                asChild
                size="sm"
                className="h-9 rounded-full bg-cream px-4 text-[12px] font-semibold text-ink hover:bg-white"
              >
                <a href="#explorer">
                  查看完整对比
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

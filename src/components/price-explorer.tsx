"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChartNoAxesColumn,
  Database,
  Info,
  MapPin,
  Table2,
} from "lucide-react";
import { CATEGORY_ICONS } from "@/components/category-icon";
import { ComparisonTable, RangeChart } from "@/components/range-chart";
import { SectionHeading } from "@/components/section-heading";
import { CitySelect, ItemSelect } from "@/components/selectors";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  CATEGORIES,
  CATEGORY_MAP,
  getProductsByCategory,
} from "@/data/catalog";
import {
  CAMPAIGNS,
  CAMPAIGN_MAP,
  QUARTERS,
  QUARTER_MAP,
  SEASONS,
} from "@/data/seasons";
import {
  LATEST_SNAPSHOT,
  formatSnapshotDate,
  getSnapshotProduct,
} from "@/data/snapshots";
import { TIERS, TIER_LIST } from "@/data/tiers";
import type { CategoryId, City, CityId, Product } from "@/data/types";
import {
  formatFactor,
  formatMultiple,
  formatPrice,
  formatRange,
  type ItemPricing,
  type PriceScenario,
  type TierPricing,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

type CompareView = "chart" | "table";

interface PriceExplorerProps {
  city: City;
  item: Product;
  pricing: ItemPricing;
  scenario: PriceScenario;
  onScenarioChange: (scenario: PriceScenario) => void;
  onCityChange: (cityId: CityId) => void;
  onItemChange: (itemId: string) => void;
}

export function PriceExplorer({
  city,
  item,
  pricing,
  scenario,
  onScenarioChange,
  onCityChange,
  onItemChange,
}: PriceExplorerProps) {
  const [view, setView] = useState<CompareView>("chart");
  const category = CATEGORY_MAP[item.categoryId];
  const products = getProductsByCategory(item.categoryId);
  const entryPricing = pricing.byTier.entry;
  const luxuryPricing = pricing.byTier.luxury;
  const largestTier = TIERS[pricing.largestStep.to];
  const largestFromTier = TIERS[pricing.largestStep.from];
  const quarter = QUARTER_MAP[scenario.quarter];
  const campaign = CAMPAIGN_MAP[scenario.campaign];
  const season = SEASONS[item.season];
  const snapshot = getSnapshotProduct(item.id);

  const handleCategoryChange = (nextCategory: CategoryId) => {
    if (nextCategory === item.categoryId) return;
    const first = getProductsByCategory(nextCategory)[0];
    if (first) onItemChange(first.id);
  };

  return (
    <section
      id="explorer"
      className="relative border-t border-ink/[0.08] bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Price Ladder"
          title={
            <>
              按品类查价，
              <span className="text-camel">看清四档价差</span>
            </>
          }
          description="选择品类、城市、季度与活动，对比同一件单品在入门、中端、高端、奢侈四档的参考价格带。到手参考价 = 全国基准价 × 城市系数 × 季节系数 × 活动系数。"
        />

        {/* ── One filter card, scoping everything below ── */}
        <div className="mt-9 rounded-[1.5rem] border border-ink/10 bg-card p-4 shadow-[0_20px_50px_-38px_rgba(30,27,23,0.45)] sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div
              className="grid grid-cols-3 gap-1 sm:flex sm:flex-wrap sm:items-center"
              role="group"
              aria-label="选择大类"
            >
              {CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const active = cat.id === item.categoryId;
                return (
                  <Button
                    key={cat.id}
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-pressed={active}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={cn(
                      "h-9 w-full justify-center rounded-full px-1 text-[12.5px] font-semibold text-muted-foreground hover:bg-ink/[0.06] hover:text-ink sm:w-auto sm:px-3 sm:text-[13px]",
                      active &&
                        "bg-ink text-cream hover:bg-ink hover:text-cream",
                    )}
                  >
                    <Icon
                      className="hidden size-4 sm:block"
                      aria-hidden="true"
                    />
                    {cat.name}
                  </Button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <ItemSelect
                id="explorer-item"
                value={item.id}
                onValueChange={onItemChange}
                variant="filter"
                className="sm:w-40"
              />
              <CitySelect
                id="explorer-city"
                value={city.id}
                onValueChange={onCityChange}
                variant="filter"
                className="sm:w-36"
              />
            </div>
          </div>

          <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto border-t border-ink/[0.07] pt-4">
            <span className="mr-1.5 hidden shrink-0 text-[11px] font-medium text-muted-foreground sm:inline">
              细分
            </span>
            {products.map((product) => {
              const active = product.id === item.id;
              return (
                <Button
                  key={product.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={active}
                  onClick={() => onItemChange(product.id)}
                  className={cn(
                    "h-8 shrink-0 rounded-full px-3 text-[12.5px] font-medium text-muted-foreground hover:bg-ink/[0.06] hover:text-ink",
                    active &&
                      "bg-ink text-cream hover:bg-ink hover:text-cream",
                  )}
                >
                  {product.name}
                </Button>
              );
            })}
          </div>

          {/* ── Quarter × campaign scenario ── */}
          <div className="mt-4 flex flex-col gap-3 border-t border-ink/[0.07] pt-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                季度
              </span>
              <div
                className="no-scrollbar flex items-center gap-1 overflow-x-auto"
                role="group"
                aria-label="选择季度"
              >
                {QUARTERS.map((entry) => {
                  const active = entry.id === scenario.quarter;
                  return (
                    <Button
                      key={entry.id}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={active}
                      title={`${entry.months} · ${entry.note}`}
                      onClick={() =>
                        onScenarioChange({ ...scenario, quarter: entry.id })
                      }
                      className={cn(
                        "h-8 shrink-0 rounded-full px-3 text-[12.5px] font-medium text-muted-foreground hover:bg-ink/[0.06] hover:text-ink",
                        active &&
                          "bg-camel text-cream hover:bg-camel hover:text-cream",
                      )}
                    >
                      {entry.name}
                      <span
                        className={cn(
                          "ml-1 text-[10.5px] font-normal",
                          active ? "text-cream/80" : "text-muted-foreground/80",
                        )}
                      >
                        {entry.season}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                活动
              </span>
              <div
                className="no-scrollbar flex items-center gap-1 overflow-x-auto"
                role="group"
                aria-label="选择活动"
              >
                {CAMPAIGNS.map((entry) => {
                  const active = entry.id === scenario.campaign;
                  return (
                    <Button
                      key={entry.id}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={active}
                      title={`${entry.timing} · ${entry.note}`}
                      onClick={() =>
                        onScenarioChange({ ...scenario, campaign: entry.id })
                      }
                      className={cn(
                        "h-8 shrink-0 rounded-full px-3 text-[12.5px] font-medium text-muted-foreground hover:bg-ink/[0.06] hover:text-ink",
                        active &&
                          "bg-camel text-cream hover:bg-camel hover:text-cream",
                      )}
                    >
                      {entry.name}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Selected item summary ── */}
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start">
            <figure className="relative w-36 shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_18px_40px_-32px_rgba(30,27,23,0.5)] sm:w-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.name}示意图`}
                width={360}
                height={450}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-ink/70 px-2 py-0.5 text-[9.5px] font-medium text-cream backdrop-blur-sm">
                示意图 · {season.name}
              </figcaption>
            </figure>

            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-serif text-[15px] italic text-camel">
                  {category.name} / {item.en}
                </span>
                <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  单位：{item.unit}
                </span>
              </div>
              <h3 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[1.9rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2.2rem]">
                {item.name}
                <span className="text-[15px] font-medium tracking-normal text-muted-foreground">
                  四档价格带
                </span>
              </h3>
              <p className="mt-3 text-[14.5px] leading-7 text-muted-foreground">
                {item.blurb}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] font-medium text-muted-foreground">
                  价格驱动
                </span>
                {item.drivers.map((driver) => (
                  <Badge
                    key={driver}
                    variant="outline"
                    className="h-6 rounded-full border-ink/10 bg-card px-2.5 text-[11px] font-medium text-ink/75"
                  >
                    {driver}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11.5px] leading-5 text-muted-foreground">
                <span className="inline-flex items-center gap-1 rounded-full bg-sage/10 px-2 py-0.5 text-[10.5px] font-semibold text-ink/75">
                  <Database className="size-3 text-camel" aria-hidden="true" />
                  季度抓取样本
                </span>
                {snapshot && snapshot.overall ? (
                  <span>
                    「{snapshot.keyword}」{LATEST_SNAPSHOT.platformName}在售{" "}
                    <strong className="font-semibold text-ink/80">
                      {snapshot.samples}
                    </strong>{" "}
                    条，到手价{" "}
                    {formatRange([snapshot.overall.min, snapshot.overall.max])}
                    ，中位 {formatPrice(snapshot.overall.median)} ·{" "}
                    {formatSnapshotDate(LATEST_SNAPSHOT.crawledAt)} 抓取
                  </span>
                ) : (
                  <span>
                    「{snapshot?.keyword ?? item.name}」本期暂无在售样本（
                    {formatSnapshotDate(LATEST_SNAPSHOT.crawledAt)} 抓取）
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ── Scenario factor matrix ── */}
          <div className="w-full shrink-0 rounded-2xl border border-ink/10 bg-card px-4 py-4 sm:w-auto sm:min-w-[300px]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
                <MapPin className="size-3.5 text-camel" aria-hidden="true" />
                {city.name} · {city.province}
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full text-[10.5px] font-medium text-muted-foreground underline decoration-dotted underline-offset-[3px] transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Info className="size-3" aria-hidden="true" />
                    系数说明
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  sideOffset={8}
                  className="max-w-[270px] rounded-xl bg-ink px-3 py-2.5 text-[11px] leading-5 text-cream"
                >
                  到手参考价 = 全国基准价 × 城市系数 × 季节系数 × 活动系数。城市系数按
                  10 城均值 1.00 归一；季节系数按「{season.name}」在 {quarter.name}{" "}
                  的需求估算；活动系数已按品类折扣敏感度调整。
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="mt-3 grid grid-cols-[46px_repeat(4,minmax(0,1fr))] items-center gap-x-1 gap-y-2 text-center">
              <span aria-hidden="true" />
              {TIER_LIST.map((tier) => (
                <span
                  key={tier.id}
                  className="text-[10px] text-muted-foreground"
                >
                  {tier.short}
                </span>
              ))}
              <span className="text-left text-[10.5px] text-muted-foreground">
                城市
              </span>
              {pricing.tiers.map((tierPricing) => (
                <span
                  key={tierPricing.tier}
                  className="text-[12.5px] font-semibold tabular-nums text-ink"
                >
                  {formatFactor(tierPricing.factor)}
                </span>
              ))}
              <span className="text-left text-[10.5px] text-muted-foreground">
                季节
              </span>
              {pricing.tiers.map((tierPricing) => (
                <span
                  key={tierPricing.tier}
                  className="text-[12.5px] font-medium tabular-nums text-ink/75"
                >
                  {formatFactor(tierPricing.seasonFactor)}
                </span>
              ))}
              <span className="text-left text-[10.5px] text-muted-foreground">
                活动
              </span>
              {pricing.tiers.map((tierPricing) => (
                <span
                  key={tierPricing.tier}
                  className="text-[12.5px] font-medium tabular-nums text-ink/75"
                >
                  {formatFactor(tierPricing.campaignFactor)}
                </span>
              ))}
              <span className="border-t border-ink/[0.08] pt-2 text-left text-[10.5px] font-semibold text-ink">
                综合
              </span>
              {pricing.tiers.map((tierPricing) => (
                <span
                  key={tierPricing.tier}
                  className="border-t border-ink/[0.08] pt-2 text-[12.5px] font-bold tabular-nums text-ink"
                >
                  {formatFactor(tierPricing.combinedFactor)}
                </span>
              ))}
            </div>

            <p className="mt-3 border-t border-ink/[0.07] pt-2.5 text-[10.5px] leading-4 text-muted-foreground">
              {quarter.name} {quarter.months}（{quarter.season}）·{" "}
              {campaign.name}（{campaign.timing}）
            </p>
            <p className="mt-1 text-[10.5px] leading-4 text-camel">
              {season.buyWindow}
            </p>
          </div>
        </div>

        {/* ── Tier cards ── */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pricing.tiers.map((tierPricing) => (
            <TierCard
              key={tierPricing.tier}
              tierPricing={tierPricing}
              city={city}
            />
          ))}
        </div>

        {/* ── Comparison chart + gap readout ── */}
        <div id="compare" className="mt-10 scroll-mt-24">
          <div className="grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
            <div className="min-w-0 rounded-[1.5rem] border border-ink/10 bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[18px] font-bold tracking-tight text-ink">
                      四档价格带对比
                    </h3>
                    <Badge
                      variant="outline"
                      className="h-5 rounded-full border-ink/10 bg-background px-2 text-[10px] font-medium text-muted-foreground"
                    >
                      对数刻度
                    </Badge>
                  </div>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {item.name} · {city.name} · {quarter.name} {quarter.season} ·{" "}
                    {campaign.name} · 横条越靠右价格越高
                  </p>
                </div>
                <ToggleGroup
                  type="single"
                  value={view}
                  onValueChange={(next) => {
                    if (next === "chart" || next === "table") setView(next);
                  }}
                  variant="outline"
                  size="sm"
                  spacing={1}
                  aria-label="切换图表或表格视图"
                  className="rounded-full border border-ink/10 bg-background p-1"
                >
                  <ToggleGroupItem
                    value="chart"
                    aria-label="图表视图"
                    className="h-7 rounded-full border-0 px-2.5 text-[11px] font-medium text-muted-foreground data-[state=on]:bg-ink data-[state=on]:text-cream"
                  >
                    <ChartNoAxesColumn className="size-3.5" aria-hidden="true" />
                    图表
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="table"
                    aria-label="表格视图"
                    className="h-7 rounded-full border-0 px-2.5 text-[11px] font-medium text-muted-foreground data-[state=on]:bg-ink data-[state=on]:text-cream"
                  >
                    <Table2 className="size-3.5" aria-hidden="true" />
                    表格
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <div className="mt-5">
                {view === "chart" ? (
                  <RangeChart
                    pricing={pricing}
                    city={city}
                    item={item}
                    scenario={scenario}
                  />
                ) : (
                  <ComparisonTable
                    pricing={pricing}
                    city={city}
                    item={item}
                    scenario={scenario}
                  />
                )}
              </div>
            </div>

            <aside
              className="flex min-w-0 flex-col rounded-[1.5rem] bg-ink p-5 text-cream shadow-[0_30px_60px_-40px_rgba(30,27,23,0.6)] sm:p-6"
              aria-label="价差速读"
            >
              <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-cream-muted">
                <span
                  className="h-px w-6 bg-camel-bright/60"
                  aria-hidden="true"
                />
                价差速读
                <span className="text-cream/25">/</span>
                <span className="font-serif text-[13px] italic normal-case tracking-normal text-camel-bright">
                  Price Gaps
                </span>
              </div>

              <h3 className="mt-3 text-[20px] font-bold leading-snug tracking-tight text-cream">
                从入门到奢侈，差了多少？
              </h3>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-[52px] font-bold leading-[0.9] tracking-[-0.04em] text-cream">
                  {formatMultiple(pricing.spread)}
                </span>
                <span className="pb-1 text-[11.5px] leading-4 text-cream-muted">
                  中位价差
                  <br />
                  入门 → 奢侈
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {pricing.steps.map((step) => (
                  <div
                    key={`${step.from}-${step.to}`}
                    className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-1.5 text-[12px] text-cream-muted">
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: TIERS[step.from].darkColor }}
                        aria-hidden="true"
                      />
                      {TIERS[step.from].short}
                      <ArrowRight
                        className="mx-0.5 size-3 text-cream-muted/50"
                        aria-hidden="true"
                      />
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: TIERS[step.to].darkColor }}
                        aria-hidden="true"
                      />
                      {TIERS[step.to].short}
                    </div>
                    <span className="text-[15px] font-bold tabular-nums text-cream">
                      {formatMultiple(step.ratio)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 border-t border-white/10 pt-4 text-[12px] leading-6 text-cream/80">
                在{city.name}、{quarter.name} {campaign.name}
                情景下，一件「{item.name}」从入门档的约{" "}
                <span className="font-semibold text-cream">
                  {formatPrice(entryPricing.typical)}
                </span>{" "}
                到奢侈档的约{" "}
                <span className="font-semibold text-cream">
                  {formatPrice(luxuryPricing.typical)}
                </span>
                ，中位价相差约{" "}
                <span className="font-semibold text-cream">
                  {formatMultiple(pricing.spread)}
                </span>
                ；最大跃迁出现在「{largestFromTier.short} → {largestTier.short}」（
                {formatMultiple(pricing.largestStep.ratio)}）。
              </p>
              <p className="mt-3 text-[10.5px] leading-5 text-cream-muted">
                按各档代表品牌中位价 × 城市 × 季节 × 活动系数计算；相邻档次价格带存在重叠，倍数代表典型水平而非绝对门槛。
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function TierCard({
  tierPricing,
  city,
}: {
  tierPricing: TierPricing;
  city: City;
}) {
  const tier = TIERS[tierPricing.tier];
  const isPromo = tierPricing.campaignFactor < 1;
  const discountPct = Math.round((1 - tierPricing.campaignFactor) * 100);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-ink/10 bg-card p-5 shadow-[0_20px_46px_-38px_rgba(30,27,23,0.5)]">
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: tier.color }}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: tier.color }}
            aria-hidden="true"
          />
          <h4 className="text-[15px] font-bold tracking-tight text-ink">
            {tier.name}
          </h4>
        </div>
        <span className="font-serif text-[13px] italic text-muted-foreground">
          {String(tier.index).padStart(2, "0")} / {tier.en}
        </span>
      </div>
      <p className="mt-1.5 min-h-[2.5rem] text-[12px] leading-5 text-muted-foreground">
        {tier.tagline}
      </p>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-muted-foreground">
            {isPromo ? "到手参考价带" : "参考价带"}
          </span>
          <span
            className="rounded-full bg-ink/[0.055] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-ink/70"
            title={`城市 ${formatFactor(tierPricing.factor)} × 季节 ${formatFactor(tierPricing.seasonFactor)} × 活动 ${formatFactor(tierPricing.campaignFactor)}`}
          >
            {city.name} 综合 {formatFactor(tierPricing.combinedFactor)}
          </span>
        </div>
        <p className="mt-1.5 text-[25px] font-bold leading-none tracking-[-0.035em] text-ink">
          {formatRange(tierPricing.range)}
        </p>
        <p className="mt-2.5 text-[11px] leading-4 text-muted-foreground">
          全国基准 {formatRange(tierPricing.baseRange)}
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] leading-4 text-muted-foreground">
          <span>常规价 {formatRange(tierPricing.regularRange)}</span>
          {isPromo ? (
            <span className="font-semibold text-camel">
              活动 −{discountPct}%
            </span>
          ) : null}
          {tierPricing.seasonFactor !== 1 ? (
            <span>
              {tierPricing.seasonFactor < 1 ? "反季" : "应季"}{" "}
              {formatFactor(tierPricing.seasonFactor)}
            </span>
          ) : null}
        </p>
      </div>

      <div className="mt-4 border-t border-ink/[0.08] pt-4">
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <span>代表品牌 / 单品</span>
          <span className="normal-case tracking-normal">
            {tierPricing.offers.length} 个参考
          </span>
        </div>
        <ul className="space-y-3">
          {tierPricing.offers.map((offer) => {
            const brand = offer.brand;
            const primary = brand.zh !== brand.name ? brand.zh : brand.name;
            const secondary = brand.zh !== brand.name ? brand.name : "";
            return (
              <li
                key={offer.brandId}
                className="flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold leading-5 text-ink">
                    {primary}
                    {secondary ? (
                      <span className="ml-1.5 text-[10.5px] font-normal text-muted-foreground">
                        {secondary}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground">
                    {offer.product}
                  </p>
                </div>
                <span
                  className="shrink-0 cursor-help pt-0.5 text-[12px] font-semibold tabular-nums leading-5 text-ink underline decoration-ink/15 decoration-dotted underline-offset-[3px]"
                  title={`${primary} 全国基准 ${formatRange(offer.price)} · 综合系数 ${formatFactor(tierPricing.combinedFactor)}（城市 ${formatFactor(tierPricing.factor)} × 季节 ${formatFactor(tierPricing.seasonFactor)} × 活动 ${formatFactor(tierPricing.campaignFactor)}）`}
                >
                  {formatRange(offer.adjustedPrice)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-2 border-t border-ink/[0.08] pt-3.5 text-[11px] text-muted-foreground">
          <span>中位价参考</span>
          <span className="text-[13px] font-bold tabular-nums text-ink">
            约 {formatPrice(tierPricing.typical)}
          </span>
        </div>
      </div>
    </article>
  );
}

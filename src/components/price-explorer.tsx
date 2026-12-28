"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChartNoAxesColumn,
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
import { TIERS, TIER_LIST } from "@/data/tiers";
import type { CategoryId, City, CityId, Product, TierId } from "@/data/types";
import {
  formatFactor,
  formatMultiple,
  formatPrice,
  formatRange,
  type AvailableTierPricing,
  type ItemPricing,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

type CompareView = "chart" | "table";

interface PriceExplorerProps {
  city: City;
  item: Product;
  pricing: ItemPricing;
  onCityChange: (cityId: CityId) => void;
  onItemChange: (itemId: string) => void;
}

export function PriceExplorer({
  city,
  item,
  pricing,
  onCityChange,
  onItemChange,
}: PriceExplorerProps) {
  const [view, setView] = useState<CompareView>("chart");
  const category = CATEGORY_MAP[item.categoryId];
  const products = getProductsByCategory(item.categoryId);
  const lowestAvailable = pricing.availableTiers[0] ?? null;
  const highestAvailable =
    pricing.availableTiers[pricing.availableTiers.length - 1] ?? null;
  const largestStep = pricing.largestStep;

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
          index="02"
          eyebrow="Price Ladder"
          title={
            <>
              按品类查价，
              <span className="text-camel">看清三档价差</span>
            </>
          }
          description="选择品类，查看同一件男装单品在入门、中端、高端三档的东莞到手参考价。每个档位只采用在东莞有已核实门店的品牌：到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数；不再叠加季度（应季 / 反季）系数，也不计 618 / 双11 / 双12 等活动折扣。某档暂无东莞在售样本时如实标注「暂无参考」，不拿外地品牌充数；门店可在下方清单中核对。"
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

          {/* ── Price basis: recent 3 months, city factor only ── */}
          <div className="mt-4 flex flex-col gap-2 border-t border-ink/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] leading-6 text-muted-foreground">
              到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数；不计季度（应季 / 反季）系数，也不叠加 618 / 双11 / 双12 等活动折扣。
            </p>
            <span className="shrink-0 self-start rounded-full border border-ink/10 bg-background px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground sm:self-auto">
              价格口径：近 3 个月 · 更新至 2026.12
            </span>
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
                示意图 · 非实拍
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
                  三档价格带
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
              <p className="mt-4 text-[11.5px] leading-5 text-muted-foreground">
                价格带只统计在东莞有已核实门店的品牌，按其近 3 个月公开零售参考区间整理，再乘东莞城市系数；不计季度与活动折扣。表中带
                <span className="mx-1 inline-flex items-center rounded-full bg-sage/10 px-2 py-0.5 text-[10.5px] font-semibold text-ink/75">
                  东莞有店
                </span>
                标记的品牌均可在下方「东莞门店」清单中核对。暂无东莞在售样本的档位会标注「暂无参考」，不引用外地品牌报价替代。
              </p>
            </div>
          </div>

          {/* ── City factor panel ── */}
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
                  到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数。东莞系数按本地大众供给充足、奥莱与商场促销频繁校准；不再应用季度（应季 / 反季）系数，也不叠加 618、双11、双12 等活动折扣。
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="mt-3 grid grid-cols-[58px_repeat(3,minmax(0,1fr))] items-center gap-x-1 gap-y-2 text-center">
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
                城市系数
              </span>
              {pricing.tiers.map((tierPricing) => (
                <span
                  key={tierPricing.tier}
                  className="text-[13px] font-bold tabular-nums text-ink"
                >
                  {formatFactor(tierPricing.factor)}
                </span>
              ))}
            </div>

            <p className="mt-3 border-t border-ink/[0.07] pt-2.5 text-[10.5px] leading-4 text-muted-foreground">
              近 3 个月公开零售参考价 × 城市系数 = 到手参考价；不计季度与活动折扣。
            </p>
            <p className="mt-1 text-[10.5px] leading-4 text-camel">
              价格口径更新至 2026.12 · 非实时报价
            </p>
          </div>
        </div>

        {/* ── Tier cards ── */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {pricing.tiers.map((tierPricing) =>
            tierPricing.available ? (
              <TierCard
                key={tierPricing.tier}
                tierPricing={tierPricing}
                city={city}
              />
            ) : (
              <UnavailableTierCard
                key={tierPricing.tier}
                tierId={tierPricing.tier}
              />
            ),
          )}
        </div>

        {/* ── Comparison chart + gap readout ── */}
        <div id="compare" className="mt-10 scroll-mt-24">
          <div className="grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
            <div className="min-w-0 rounded-[1.5rem] border border-ink/10 bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[18px] font-bold tracking-tight text-ink">
                      三档价格带对比
                    </h3>
                    <Badge
                      variant="outline"
                      className="h-5 rounded-full border-ink/10 bg-background px-2 text-[10px] font-medium text-muted-foreground"
                    >
                      对数刻度
                    </Badge>
                  </div>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {item.name} · {city.name} · 近 3 个月到手参考价 · 横条越靠右价格越高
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
                  <RangeChart pricing={pricing} city={city} item={item} />
                ) : (
                  <ComparisonTable pricing={pricing} city={city} item={item} />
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
                {pricing.spread !== null && lowestAvailable && highestAvailable
                  ? `从${TIERS[lowestAvailable.tier].short}到${TIERS[highestAvailable.tier].short}，差了多少？`
                  : "目前只有部分档位有样本"}
              </h3>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-[52px] font-bold leading-[0.9] tracking-[-0.04em] text-cream">
                  {pricing.spread !== null
                    ? formatMultiple(pricing.spread)
                    : "—"}
                </span>
                <span className="pb-1 text-[11.5px] leading-4 text-cream-muted">
                  中位价差
                  <br />
                  {lowestAvailable && highestAvailable && pricing.spread !== null
                    ? `${TIERS[lowestAvailable.tier].short} → ${TIERS[highestAvailable.tier].short}`
                    : "有样本档位不足两档"}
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
                {pricing.steps.length === 0 ? (
                  <p className="border-b border-white/[0.08] pb-3 text-[12px] leading-5 text-cream-muted last:border-0">
                    当前品类暂无相邻档位可比较：或只有一个档位有东莞在售品牌样本，或尚无任何样本。
                  </p>
                ) : null}
              </div>

              <p className="mt-5 border-t border-white/10 pt-4 text-[12px] leading-6 text-cream/80">
                {lowestAvailable && highestAvailable ? (
                  pricing.spread !== null ? (
                    <>
                      按近 3 个月价格口径，在{city.name}，一件「{item.name}」从
                      {TIERS[lowestAvailable.tier].short}档的约{" "}
                      <span className="font-semibold text-cream">
                        {formatPrice(lowestAvailable.typical)}
                      </span>{" "}
                      到{TIERS[highestAvailable.tier].short}档的约{" "}
                      <span className="font-semibold text-cream">
                        {formatPrice(highestAvailable.typical)}
                      </span>
                      ，中位价相差约{" "}
                      <span className="font-semibold text-cream">
                        {formatMultiple(pricing.spread)}
                      </span>
                      {largestStep ? (
                        <>
                          ；最大跃迁出现在「{TIERS[largestStep.from].short} →{" "}
                          {TIERS[largestStep.to].short}」（
                          {formatMultiple(largestStep.ratio)}）。
                        </>
                      ) : null}
                      {pricing.availableTiers.length < TIER_LIST.length
                        ? ` 其余 ${TIER_LIST.length - pricing.availableTiers.length} 个档位暂无东莞在售样本。`
                        : null}
                    </>
                  ) : (
                    <>
                      按近 3 个月价格口径，在{city.name}，「{item.name}」目前只有
                      {TIERS[lowestAvailable.tier].short}档有东莞在售品牌样本，到手参考价约{" "}
                      <span className="font-semibold text-cream">
                        {formatPrice(lowestAvailable.typical)}
                      </span>
                      ；其余档位暂无东莞在售样本，未用外地品牌报价替代。
                    </>
                  )
                ) : (
                  <>当前品类暂无可核实的东莞在售品牌样本。</>
                )}
              </p>
              <p className="mt-3 text-[10.5px] leading-5 text-cream-muted">
                按各档东莞有店代表品牌近 3 个月的公开零售参考中位价 × 东莞城市系数计算；不计季度与活动折扣。价格带存在重叠，倍数代表典型水平而非绝对门槛；缺失档位不参与价差计算。
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function UnavailableTierCard({ tierId }: { tierId: TierId }) {
  const tier = TIERS[tierId];
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-dashed border-ink/15 bg-card/60 p-5">
      <div
        className="absolute inset-x-0 top-0 h-1 opacity-40"
        style={{ backgroundColor: tier.color }}
        aria-hidden="true"
      />
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <span
            className="size-2.5 rounded-full opacity-50"
            style={{ backgroundColor: tier.color }}
            aria-hidden="true"
          />
          <h4 className="text-[15px] font-bold tracking-tight text-ink/70">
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
      <div className="mt-4 flex flex-1 flex-col justify-center rounded-xl border border-dashed border-ink/10 bg-background/50 px-4 py-8 text-center">
        <p className="text-[15px] font-semibold text-ink/70">暂无参考</p>
        <p className="mt-2 text-[11.5px] leading-5 text-muted-foreground">
          该档位暂无在东莞有已核实门店的参考品牌样本。为保证参考数据源只取东莞有店品牌，这里不引用外地或未核实门店的品牌报价。
        </p>
      </div>
      <div className="mt-4 border-t border-ink/[0.08] pt-3.5 text-[11px] text-muted-foreground">
        待核实更多东莞在售品牌后补充
      </div>
    </article>
  );
}

function TierCard({
  tierPricing,
  city,
}: {
  tierPricing: AvailableTierPricing;
  city: City;
}) {
  const tier = TIERS[tierPricing.tier];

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
            近 3 个月到手参考价带
          </span>
          <span
            className="rounded-full bg-ink/[0.055] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-ink/70"
            title={`到手参考价 = 近 3 个月公开零售参考价 × ${city.name}城市系数 ${formatFactor(tierPricing.factor)}`}
          >
            {city.name}系数 {formatFactor(tierPricing.factor)}
          </span>
        </div>
        <p className="mt-1.5 text-[25px] font-bold leading-none tracking-[-0.035em] text-ink">
          {formatRange(tierPricing.range)}
        </p>
        <p className="mt-2.5 text-[11px] leading-4 text-muted-foreground">
          近 3 个月参考价 {formatRange(tierPricing.baseRange)}
        </p>
        <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
          不计季度与活动折扣 · 非实时报价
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
            const inDg = Boolean(brand?.scope);
            const primary = brand?.name ?? offer.brandId;
            const secondary = brand?.en ?? "";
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
                    {inDg ? (
                      <span
                        className="ml-1.5 inline-flex items-center rounded-full bg-sage/10 px-1.5 py-px align-middle text-[9.5px] font-semibold leading-4 text-sage"
                        title={
                          brand?.scope === "local"
                            ? "东莞本地品牌"
                            : "在东莞有已核实门店"
                        }
                      >
                        {brand?.scope === "local" ? "东莞本地" : "东莞有店"}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground">
                    {offer.product}
                  </p>
                </div>
                <span
                  className="shrink-0 cursor-help pt-0.5 text-[12px] font-semibold tabular-nums leading-5 text-ink underline decoration-ink/15 decoration-dotted underline-offset-[3px]"
                  title={`${primary} 近 3 个月参考价 ${formatRange(offer.price)} × ${city.name}城市系数 ${formatFactor(tierPricing.factor)} = 到手参考价 ${formatRange(offer.adjustedPrice)}`}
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
          <span>到手参考价中位 {TIERS[tierPricing.tier].short}档</span>
          <span className="text-[13px] font-bold tabular-nums text-ink">
            约 {formatPrice(tierPricing.typical)}
          </span>
        </div>
      </div>
    </article>
  );
}

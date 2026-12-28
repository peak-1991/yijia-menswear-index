"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { TIERS } from "@/data/tiers";
import type { City, Product, TierId } from "@/data/types";
import {
  formatAxisTick,
  formatFactor,
  formatMultiple,
  formatPrice,
  formatRange,
  getLogAxis,
  logPosition,
  type ItemPricing,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

const LABEL_COL = 104;
const VALUE_COL = 136;
const ROW_H = 60;
const AXIS_H = 32;
const MIN_INNER_W = 660;
const TOOLTIP_W = 236;

interface ActiveTip {
  tier: TierId;
  x: number;
  y: number;
  placement: "below" | "above";
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** Fixed-precision percentage string so SSR and client inline styles match. */
function pct(value: number): string {
  return `${value.toFixed(3)}%`;
}

/** Pick up to `max` evenly spaced ticks, always keeping both ends. */
function pickTicks(ticks: number[], max: number): number[] {
  if (ticks.length <= max) return ticks;
  const picked: number[] = [];
  for (let i = 0; i < max; i += 1) {
    const index = Math.round((i * (ticks.length - 1)) / (max - 1));
    if (!picked.includes(ticks[index])) picked.push(ticks[index]);
  }
  return picked;
}

interface RangeChartProps {
  pricing: ItemPricing;
  city: City;
  item: Product;
}

export function RangeChart({ pricing, city, item }: RangeChartProps) {
  const [active, setActive] = useState<ActiveTip | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const axis = getLogAxis(pricing.min, pricing.max);
  const activePricing = active ? pricing.byTier[active.tier] : null;
  const compactTicks = pickTicks(axis.ticks, 4);

  const tipY = (rowIndex: number) =>
    rowIndex < 2 ? rowIndex * ROW_H + ROW_H - 6 : rowIndex * ROW_H - 6;

  const handlePointerMove = (
    event: ReactPointerEvent<HTMLButtonElement>,
    tier: TierId,
    rowIndex: number,
  ) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const half = TOOLTIP_W / 2 + 8;
    const x = clamp(
      event.clientX - rect.left,
      half,
      Math.max(half, rect.width - half),
    );
    setActive({
      tier,
      x,
      y: tipY(rowIndex),
      placement: rowIndex < 2 ? "below" : "above",
    });
  };

  const handleFocus = (tier: TierId, rowIndex: number, typicalPct: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const half = TOOLTIP_W / 2 + 8;
    const innerWidth = Math.max(rect.width, MIN_INNER_W);
    const plotWidth = innerWidth - LABEL_COL - VALUE_COL;
    const rawX = LABEL_COL + (typicalPct / 100) * plotWidth;
    const x = clamp(rawX, half, Math.max(half, rect.width - half));
    setActive({
      tier,
      x,
      y: tipY(rowIndex),
      placement: rowIndex < 2 ? "below" : "above",
    });
  };

  return (
    <div ref={wrapperRef} className="relative">
      {/* Compact layout for phones / tablets / small laptops: no horizontal scroll */}
      <div className="xl:hidden">
        <div className="space-y-4">
          {pricing.tiers.map((tierPricing) => {
            const tier = TIERS[tierPricing.tier];
            if (!tierPricing.available) {
              return (
                <div key={tierPricing.tier}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink/60">
                      <span
                        className="size-2.5 shrink-0 rounded-full opacity-50"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      {tier.name}
                      <span className="font-serif text-[11px] font-normal italic text-muted-foreground">
                        {tier.en}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] font-medium text-muted-foreground">
                      暂无参考
                    </span>
                  </div>
                  <p className="mt-1.5 text-[10.5px] leading-5 text-muted-foreground">
                    该档位暂无在东莞有已核实门店的品牌样本，不引用外地品牌报价替代。
                  </p>
                </div>
              );
            }
            const left = logPosition(tierPricing.range[0], axis.domain) * 100;
            const right = logPosition(tierPricing.range[1], axis.domain) * 100;
            const typical =
              logPosition(tierPricing.typical, axis.domain) * 100;

            return (
              <div key={tierPricing.tier}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: tier.color }}
                      aria-hidden="true"
                    />
                    {tier.name}
                    <span className="font-serif text-[11px] font-normal italic text-muted-foreground">
                      {tier.en}
                    </span>
                  </span>
                  <span className="shrink-0 text-[13px] font-semibold tabular-nums text-ink">
                    {formatRange(tierPricing.range)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3 text-[10.5px] text-muted-foreground">
                  <span>
                    中位价约{" "}
                    <span className="font-medium text-ink/75">
                      {formatPrice(tierPricing.typical)}
                    </span>
                  </span>
                  <span>近 3 个月参考 {formatRange(tierPricing.baseRange)}</span>
                </div>
                <div className="relative mt-2 h-6">
                  <div
                    className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-ink/[0.06]"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute top-1/2 h-3 -translate-y-1/2 rounded-[4px]"
                    style={{
                      left: pct(left),
                      width: pct(Math.max(right - left, 2)),
                      backgroundColor: tier.color,
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-card"
                    style={{ left: pct(typical), borderColor: tier.color }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative mt-3 h-6 border-t border-ink/[0.08]">
          {compactTicks.map((tick, index) => (
            <span
              key={tick}
              className={cn(
                "absolute top-1.5 text-[10px] font-medium tabular-nums text-muted-foreground",
                index === 0
                  ? "left-0"
                  : index === compactTicks.length - 1
                    ? "right-0"
                    : "-translate-x-1/2",
              )}
              style={
                index === 0 || index === compactTicks.length - 1
                  ? undefined
                  : { left: pct(logPosition(tick, axis.domain) * 100) }
              }
            >
              {formatAxisTick(tick)}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10.5px] leading-5 text-muted-foreground">
          横条为价格带，圆点为中位价；刻度为对数刻度。切换「表格」可看明细。
        </p>
      </div>

      {/* Full log chart for wide screens */}
      <div className="hidden xl:block">
        <div className="no-scrollbar overflow-x-auto pb-1">
          <div className="relative min-w-[660px]">
            {/* Hairline gridlines, one step off the surface */}
            <div
              className="pointer-events-none absolute top-0"
              style={{
                left: LABEL_COL,
                right: VALUE_COL,
                height: ROW_H * pricing.tiers.length,
              }}
              aria-hidden="true"
            >
              {axis.ticks.map((tick) => (
                <div
                  key={tick}
                  className="absolute bottom-0 top-0 w-px bg-ink/[0.065]"
                  style={{ left: pct(logPosition(tick, axis.domain) * 100) }}
                />
              ))}
            </div>

            <div className="relative">
              {pricing.tiers.map((tierPricing, index) => {
                const tier = TIERS[tierPricing.tier];
                if (!tierPricing.available) {
                  return (
                    <div
                      key={tierPricing.tier}
                      className="relative grid items-center"
                      style={{
                        gridTemplateColumns: `${LABEL_COL}px minmax(0, 1fr) ${VALUE_COL}px`,
                        height: ROW_H,
                      }}
                    >
                      <div className="flex items-center gap-2.5 pr-2">
                        <span
                          className="size-2.5 shrink-0 rounded-full opacity-40"
                          style={{ backgroundColor: tier.color }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-semibold leading-tight text-ink/60">
                            {tier.name}
                          </div>
                          <div className="mt-1 font-serif text-[11px] italic leading-none text-muted-foreground">
                            {tier.en}
                          </div>
                        </div>
                      </div>
                      <div className="relative flex h-full items-center justify-center">
                        <div
                          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink/[0.05]"
                          aria-hidden="true"
                        />
                        <span className="relative rounded-full bg-card px-2 text-[10.5px] text-muted-foreground">
                          暂无东莞在售品牌样本
                        </span>
                      </div>
                      <div className="pl-4 text-right">
                        <div className="text-[12px] font-medium leading-tight text-muted-foreground">
                          暂无参考
                        </div>
                      </div>
                    </div>
                  );
                }
                const left = logPosition(tierPricing.range[0], axis.domain) * 100;
                const right =
                  logPosition(tierPricing.range[1], axis.domain) * 100;
                const typical =
                  logPosition(tierPricing.typical, axis.domain) * 100;
                const isActive = active?.tier === tierPricing.tier;
                const rangeLabel = formatRange(tierPricing.range);
                const typicalLabel = formatPrice(tierPricing.typical);

                return (
                  <div
                    key={tierPricing.tier}
                    className="relative grid items-center"
                    style={{
                      gridTemplateColumns: `${LABEL_COL}px minmax(0, 1fr) ${VALUE_COL}px`,
                      height: ROW_H,
                    }}
                  >
                    <div className="flex items-center gap-2.5 pr-2">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold leading-tight text-ink">
                          {tier.name}
                        </div>
                        <div className="mt-1 font-serif text-[11px] italic leading-none text-muted-foreground">
                          {tier.en}
                        </div>
                      </div>
                    </div>

                    <div className="relative h-full">
                      <div
                        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink/[0.05]"
                        aria-hidden="true"
                      />
                      <div
                        className={cn(
                          "absolute top-1/2 h-3.5 -translate-y-1/2 rounded-[4px] transition-[filter,transform] duration-150",
                          isActive && "brightness-110",
                        )}
                        style={{
                          left: pct(left),
                          width: pct(Math.max(right - left, 1.2)),
                          backgroundColor: tier.color,
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-card"
                        style={{
                          left: pct(typical),
                          borderColor: tier.color,
                        }}
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        className="absolute inset-0 z-10 cursor-default rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                        aria-label={`${item.name} ${tier.name}：${city.name}近 3 个月到手参考价 ${rangeLabel}，中位价 ${typicalLabel}。近 3 个月公开零售参考价 ${formatRange(tierPricing.baseRange)}，东莞城市系数 ${formatFactor(tierPricing.factor)}。`}
                        onPointerMove={(event) =>
                          handlePointerMove(event, tierPricing.tier, index)
                        }
                        onPointerLeave={() => setActive(null)}
                        onFocus={() =>
                          handleFocus(tierPricing.tier, index, typical)
                        }
                        onBlur={() => setActive(null)}
                        onKeyDown={(event) => {
                          if (event.key === "Escape") setActive(null);
                        }}
                      />
                    </div>

                    <div className="pl-4 text-right">
                      <div className="text-[13px] font-semibold leading-tight tabular-nums text-ink">
                        {rangeLabel}
                      </div>
                      <div className="mt-1 text-[11px] leading-tight tabular-nums text-muted-foreground">
                        中位 {typicalLabel}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Axis band: always part of the chart, never a nested scroll */}
            <div
              className="grid"
              style={{
                gridTemplateColumns: `${LABEL_COL}px minmax(0, 1fr) ${VALUE_COL}px`,
                height: AXIS_H,
              }}
            >
              <div />
              <div className="relative h-full">
                {axis.ticks.map((tick) => (
                  <span
                    key={tick}
                    className="absolute top-1.5 -translate-x-1/2 text-[10px] font-medium tabular-nums text-muted-foreground"
                    style={{
                      left: pct(logPosition(tick, axis.domain) * 100),
                    }}
                  >
                    {formatAxisTick(tick)}
                  </span>
                ))}
              </div>
              <div className="pt-1.5 text-right text-[10px] text-muted-foreground/80">
                对数刻度
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-5 rounded-[2px] bg-camel"
              aria-hidden="true"
            />
            价格带（低–高）
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full border-2 border-camel bg-card"
              aria-hidden="true"
            />
            中位价
          </span>
          <span className="ml-auto hidden sm:inline">
            悬停或聚焦横条查看明细
          </span>
        </div>

        {active && activePricing && activePricing.available ? (
          <div
            role="tooltip"
            className="pointer-events-none absolute z-30 w-[236px] rounded-2xl border border-white/10 bg-ink p-3.5 text-cream shadow-[0_24px_50px_-18px_rgba(30,27,23,0.65)]"
            style={{
              left: active.x,
              top: active.y,
              transform:
                active.placement === "below"
                  ? "translateX(-50%)"
                  : "translate(-50%, -100%)",
            }}
          >
            <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream-muted">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-0.5 w-3.5 rounded-full"
                  style={{
                    backgroundColor: TIERS[activePricing.tier].darkColor,
                  }}
                  aria-hidden="true"
                />
                {TIERS[activePricing.tier].name}
              </span>
              <span className="normal-case tracking-normal">
                {city.name}系数 {formatFactor(activePricing.factor)}
              </span>
            </div>
            <p className="mt-2 text-[18px] font-bold leading-tight tracking-tight text-cream">
              {formatRange(activePricing.range)}
            </p>
            <p className="mt-1 text-[11px] text-cream-muted">
              中位价约{" "}
              <span className="font-semibold text-cream">
                {formatPrice(activePricing.typical)}
              </span>
            </p>
            <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-cream-muted">近 3 个月参考价</span>
                <span className="tabular-nums text-cream/90">
                  {formatRange(activePricing.baseRange)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-cream-muted">
                  {city.name}城市系数（近 3 个月到手参考价 = 参考价 × 系数）
                </span>
                <span className="tabular-nums text-cream/90">
                  {formatFactor(activePricing.factor)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="shrink-0 text-cream-muted">代表品牌</span>
                <span className="truncate text-cream/90">
                  {activePricing.offers
                    .map((offer) =>
                      offer.brand.zh !== offer.brand.name
                        ? offer.brand.zh
                        : offer.brand.name,
                    )
                    .join(" · ")}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ComparisonTable({
  pricing,
  city,
  item,
}: {
  pricing: ItemPricing;
  city: City;
  item: Product;
}) {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-ink/10">
        <table className="w-full min-w-[560px] text-left text-[12px]">
          <caption className="sr-only">
            {item.name}在{city.name}的近 3 个月到手参考价表
          </caption>
          <thead className="bg-ink/[0.035] text-[11px] text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                档次
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                到手参考价
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                近 3 个月参考价
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                中位价
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                较上一档
              </th>
            </tr>
          </thead>
          <tbody>
            {pricing.tiers.map((tierPricing) => {
              const tier = TIERS[tierPricing.tier];
              if (!tierPricing.available) {
                return (
                  <tr
                    key={tierPricing.tier}
                    className="border-t border-ink/[0.07] text-muted-foreground"
                  >
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink/60">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="size-2 rounded-full opacity-50"
                          style={{ backgroundColor: tier.color }}
                          aria-hidden="true"
                        />
                        {tier.name}
                      </span>
                    </th>
                    <td colSpan={4} className="px-4 py-3.5 text-[11.5px] leading-5">
                      暂无东莞在售品牌样本，不引用外地品牌报价替代
                    </td>
                  </tr>
                );
              }
              const step = pricing.steps.find((entry) => entry.to === tierPricing.tier) ?? null;
              return (
                <tr
                  key={tierPricing.tier}
                  className="border-t border-ink/[0.07]"
                >
                  <th scope="row" className="px-4 py-3.5 font-medium text-ink">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      {tier.name}
                    </span>
                  </th>
                  <td className="px-4 py-3.5 font-semibold tabular-nums text-ink">
                    {formatRange(tierPricing.range)}
                  </td>
                  <td className="px-4 py-3.5 tabular-nums text-muted-foreground">
                    {formatRange(tierPricing.baseRange)}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-ink">
                    {formatPrice(tierPricing.typical)}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                    {step ? formatMultiple(step.ratio) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
        到手参考价 = 近 3 个月公开零售参考价 × {city.name}城市系数（入门{" "}
        {formatFactor(city.factors.entry)} · 中端{" "}
        {formatFactor(city.factors.mid)} · 高端{" "}
        {formatFactor(city.factors.premium)}）。不再应用季度（应季 / 反季）系数，也不叠加 618、双11、双12 等活动折扣。每个档位只统计在东莞有已核实门店的品牌样本；相邻有样本档位的价格带存在重叠，中位价用于衡量典型水平，缺失档位不参与价差计算。
      </p>
    </div>
  );
}

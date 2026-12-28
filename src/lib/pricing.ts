import { BRAND_MAP } from "@/data/brands";
import { TIER_IDS } from "@/data/cities";
import { TIER_ORDER, TIERS } from "@/data/tiers";
import type {
  Brand,
  BrandOffer,
  City,
  Product,
  TierId,
} from "@/data/types";

/**
 * 到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数。
 * 不再应用季度（应季 / 反季）系数，也不叠加 618 / 双11 / 双12 等活动折扣。
 */
export interface PricedOffer extends BrandOffer {
  brand: Brand;
  adjustedPrice: [number, number];
}

export interface TierPricingBase {
  tier: TierId;
  /** City terminal-price factor. */
  factor: number;
  offers: PricedOffer[];
}

/** A tier with at least one brand that has a verified store in Dongguan. */
export interface AvailableTierPricing extends TierPricingBase {
  available: true;
  offers: PricedOffer[];
  /** Recent-3-month public retail reference range before the city factor. */
  baseRange: [number, number];
  /** Dongguan reference range: recent-3-month range × city factor. */
  range: [number, number];
  baseTypical: number;
  /** Dongguan typical price after the city factor. */
  typical: number;
}

/** A tier with no reference offer from a brand that has a Dongguan store. */
export interface UnavailableTierPricing extends TierPricingBase {
  available: false;
  offers: [];
  baseRange: null;
  range: null;
  baseTypical: null;
  typical: null;
}

export type TierPricing = AvailableTierPricing | UnavailableTierPricing;

export interface StepRatio {
  from: TierId;
  to: TierId;
  ratio: number;
}

export interface ItemPricing {
  /** All three tiers in order; check `available` before reading prices. */
  tiers: TierPricing[];
  byTier: Record<TierId, TierPricing>;
  /** Only tiers backed by at least one Dongguan-store brand offer. */
  availableTiers: AvailableTierPricing[];
  steps: StepRatio[];
  largestStep: StepRatio | null;
  /** Typical-price multiple between the lowest and highest available tiers. */
  spread: number | null;
  /** Lowest and highest Dongguan reference prices across available tiers. */
  min: number;
  max: number;
}

/** Round a CNY price to a human-friendly reference value. */
export function roundPrice(value: number): number {
  if (value >= 10000) return Math.round(value / 500) * 500;
  if (value >= 1000) return Math.round(value / 50) * 50;
  if (value >= 100) return Math.round(value / 10) * 10;
  return Math.round(value);
}

export function formatNumber(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatPrice(value: number): string {
  return `¥${formatNumber(value)}`;
}

/** "¥299–999" (single currency symbol) or "¥299" when equal. */
export function formatRange(range: [number, number]): string {
  const [low, high] = range;
  if (low === high) return formatPrice(low);
  return `¥${formatNumber(low)}–${formatNumber(high)}`;
}

export function formatFactor(factor: number): string {
  return `${factor.toFixed(2)}×`;
}

export function formatAxisTick(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `¥${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (value >= 1000) {
    const k = value / 1000;
    return `¥${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `¥${value}`;
}

export function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

export function getTierPricing(
  item: Product,
  tier: TierId,
  city: City,
): TierPricing {
  const factor = city.factors[tier];
  const offers = (item.offers[tier] ?? []).map((offer) => ({
    ...offer,
    brand: BRAND_MAP[offer.brandId],
    adjustedPrice: [
      roundPrice(offer.price[0] * factor),
      roundPrice(offer.price[1] * factor),
    ] as [number, number],
  }));

  if (offers.length === 0) {
    return {
      tier,
      factor,
      available: false,
      offers: [],
      baseRange: null,
      range: null,
      baseTypical: null,
      typical: null,
    };
  }

  const lows = offers.map((offer) => offer.price[0]);
  const highs = offers.map((offer) => offer.price[1]);
  const mids = offers.map((offer) => (offer.price[0] + offer.price[1]) / 2);
  const baseTypicalRaw = median(mids);
  const baseRange: [number, number] = [Math.min(...lows), Math.max(...highs)];

  return {
    tier,
    factor,
    available: true,
    offers,
    baseRange,
    range: [
      roundPrice(baseRange[0] * factor),
      roundPrice(baseRange[1] * factor),
    ],
    baseTypical: roundPrice(baseTypicalRaw),
    typical: roundPrice(baseTypicalRaw * factor),
  };
}

export function getItemPricing(item: Product, city: City): ItemPricing {
  const tiers = TIER_ORDER.map((tier) => getTierPricing(item, tier, city));
  const byTier = Object.fromEntries(
    tiers.map((entry) => [entry.tier, entry]),
  ) as Record<TierId, TierPricing>;
  const availableTiers = tiers.filter(
    (entry): entry is AvailableTierPricing => entry.available,
  );

  const steps: StepRatio[] = [];
  for (let i = 1; i < availableTiers.length; i += 1) {
    const previous = availableTiers[i - 1];
    const current = availableTiers[i];
    steps.push({
      from: previous.tier,
      to: current.tier,
      ratio: current.typical / previous.typical,
    });
  }
  const largestStep = steps.length
    ? steps.reduce((best, step) => (step.ratio > best.ratio ? step : best))
    : null;
  const firstTier = availableTiers[0];
  const lastTier = availableTiers[availableTiers.length - 1];

  return {
    tiers,
    byTier,
    availableTiers,
    steps,
    largestStep,
    spread:
      availableTiers.length >= 2 && firstTier && lastTier
        ? lastTier.typical / firstTier.typical
        : null,
    min: availableTiers.length
      ? Math.min(...availableTiers.map((entry) => entry.range[0]))
      : 1,
    max: availableTiers.length
      ? Math.max(...availableTiers.map((entry) => entry.range[1]))
      : 1,
  };
}

export function formatMultiple(value: number): string {
  if (value >= 10) return `×${value.toFixed(0)}`;
  return `×${value.toFixed(1)}`;
}

/* ───────────────────────── Log price axis ───────────────────────── */

const NICE_TICKS = [
  10, 30, 100, 300, 1000, 3000, 10000, 30000, 100000, 300000, 1000000,
];

export interface LogAxis {
  domain: [number, number];
  ticks: number[];
}

/**
 * Build a clean 1–3–10 log axis that always includes the data range.
 * `minValue` and `maxValue` are the lowest and highest plotted prices.
 */
export function getLogAxis(minValue: number, maxValue: number): LogAxis {
  const lowTarget = minValue * 0.85;
  const highTarget = maxValue * 1.02;

  let firstIndex = NICE_TICKS.findIndex((tick) => tick >= lowTarget);
  if (firstIndex < 0) firstIndex = 0;
  if (firstIndex > 0) firstIndex -= 1;

  let lastIndex = NICE_TICKS.findIndex((tick) => tick >= highTarget);
  if (lastIndex < 0) lastIndex = NICE_TICKS.length - 1;
  if (lastIndex < firstIndex + 2) lastIndex = Math.min(firstIndex + 2, NICE_TICKS.length - 1);

  const ticks = NICE_TICKS.slice(firstIndex, lastIndex + 1);
  return { domain: [ticks[0], ticks[ticks.length - 1]], ticks };
}

/** Map a price to a 0–1 position on a log axis. */
export function logPosition(value: number, domain: [number, number]): number {
  const [low, high] = domain;
  return (
    (Math.log10(value) - Math.log10(low)) /
    (Math.log10(high) - Math.log10(low))
  );
}

/* ───────────────────────── City factor heatmap ───────────────────────── */

export interface FactorBand {
  key: string;
  label: string;
  rangeLabel: string;
  bg: string;
  fg: string;
}

/**
 * Diverging 7-class scale around the 1.00 baseline: cool = below baseline,
 * neutral grey = baseline, warm = above baseline. Cell values are always
 * printed, so colour is never the only encoding.
 */
export const FACTOR_BANDS: FactorBand[] = [
  { key: "cool-strong", label: "明显低", rangeLabel: "≤ 0.90", bg: "#2F7378", fg: "#FFFFFF" },
  { key: "cool-medium", label: "偏低", rangeLabel: "0.91–0.96", bg: "#6FAEB0", fg: "#1E1B17" },
  { key: "cool-light", label: "略低", rangeLabel: "0.97–0.99", bg: "#CFE4E4", fg: "#1E1B17" },
  { key: "neutral", label: "基准", rangeLabel: "1.00", bg: "#ECE9E2", fg: "#1E1B17" },
  { key: "warm-light", label: "略高", rangeLabel: "1.01–1.03", bg: "#F1D2B4", fg: "#1E1B17" },
  { key: "warm-medium", label: "偏高", rangeLabel: "1.04–1.07", bg: "#DFA977", fg: "#1E1B17" },
  { key: "warm-strong", label: "明显高", rangeLabel: "≥ 1.08", bg: "#9F5A30", fg: "#FFFFFF" },
];

export function getFactorBand(factor: number): FactorBand {
  const f = Math.round(factor * 100) / 100;
  if (f <= 0.9) return FACTOR_BANDS[0];
  if (f <= 0.96) return FACTOR_BANDS[1];
  if (f < 1) return FACTOR_BANDS[2];
  if (f === 1) return FACTOR_BANDS[3];
  if (f <= 1.03) return FACTOR_BANDS[4];
  if (f <= 1.07) return FACTOR_BANDS[5];
  return FACTOR_BANDS[6];
}

/* ───────────────────────── City comparisons ───────────────────────── */

export interface FactorDelta {
  pct: number;
  direction: "lower" | "higher" | "same";
  text: string;
}

/** Compare `selected` against `reference` and describe the gap in percent. */
export function compareFactors(selected: number, reference: number): FactorDelta {
  const diff = (selected - reference) / reference;
  const pct = Math.round(Math.abs(diff) * 100);
  if (pct === 0) return { pct: 0, direction: "same", text: "基本持平" };
  if (diff < 0) return { pct, direction: "lower", text: `低约 ${pct}%` };
  return { pct, direction: "higher", text: `高约 ${pct}%` };
}

export function getTierLabel(tier: TierId): string {
  return TIERS[tier].name;
}

export { TIER_IDS, TIER_ORDER };

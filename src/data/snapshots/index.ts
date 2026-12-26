import type { QuarterId, TierId } from "../types";
import raw from "./2026-Q4.json";

/** Descriptive statistics for a set of live listing prices (CNY). */
export interface SnapshotStats {
  n: number;
  min: number;
  median: number;
  max: number;
}

/** Live market samples collected for one catalog product in a quarter. */
export interface SnapshotProduct {
  productId: string;
  keyword: string;
  /** In-stock, priced listings found for the keyword. */
  samples: number;
  /** Listings whose title matched a brand in the reference library. */
  matched: number;
  overall: SnapshotStats | null;
  byTier: Partial<Record<TierId, SnapshotStats>>;
  error?: string;
}

/**
 * Shape shared by the bundled JSON (written by `npm run crawl`) and the
 * Cloudflare Worker API (`GET /api/snapshots/latest`, stored in D1).
 */
export interface PriceSnapshot {
  id: string;
  quarter: QuarterId;
  label: string;
  crawledAt: string;
  platform: string;
  platformName: string;
  cityCode: string;
  keywords: number;
  keywordsDone: number;
  samples: number;
  matchedSamples: number;
  products: Record<string, SnapshotProduct>;
}

/**
 * Latest quarterly crawl snapshot bundled with the app. Regenerate with
 * `npm run crawl`; the Cloudflare Worker writes the same payload into D1.
 */
export const LATEST_SNAPSHOT = raw as unknown as PriceSnapshot;

export function getSnapshotProduct(productId: string): SnapshotProduct | null {
  return LATEST_SNAPSHOT.products[productId] ?? null;
}

/** Crawl timestamps are stored in UTC; the audience reads them in Beijing time. */
const BEIJING_OFFSET_MS = 8 * 60 * 60 * 1000;

function beijingIso(iso: string): { date: string; time: string } | null {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return null;
  const shifted = new Date(ms + BEIJING_OFFSET_MS).toISOString();
  return { date: shifted.slice(0, 10), time: shifted.slice(11, 16) };
}

/** ISO timestamp → "2026.12.27" (Beijing time) */
export function formatSnapshotDate(iso: string): string {
  const parts = beijingIso(iso);
  if (!parts) return iso;
  return parts.date.replace(/-/g, ".");
}

/** ISO timestamp → "2026-12-27 00:47（北京时间）" */
export function formatSnapshotTime(iso: string): string {
  const parts = beijingIso(iso);
  if (!parts) return iso;
  return `${parts.date} ${parts.time}（北京时间）`;
}

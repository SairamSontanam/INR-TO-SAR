/**
 * Core data shapes for Gold Tracker.
 *
 * These mirror the normalized structure described in the architecture
 * write-up: one row per price observation, with raw inputs kept
 * alongside derived values so nothing has to be recalculated from
 * scratch, and nothing is rounded until it's displayed (see §19).
 */

export type GoldPurity = "24k" | "22k" | "21k" | "18k";

/** Multiply the 24K price by this fraction to get any other purity. */
export const PURITY_FRACTION: Record<GoldPurity, number> = {
  "24k": 1,
  "22k": 0.916,
  "21k": 0.875,
  "18k": 0.75,
};

export type Market = "india" | "saudi";

export type PriceUnit = "gram" | "ten_gram" | "ounce";

/**
 * One normalized price observation, as it will be stored in Supabase
 * (Phase 5) and served by our backend API routes (Phase 2–3).
 *
 * Only the 24K price is stored per market — 22K/21K/18K are derived
 * on the fly using PURITY_FRACTION, so we never store duplicate rows
 * per karat (see §15: "do not store unnecessary duplicate data").
 */
export interface PriceObservation {
  observedAt: string; // ISO 8601, UTC
  spotUsdPerOz: number; // raw XAU/USD spot price from the gold provider
  inrPerUsd: number; // from the FX provider (Frankfurter)
  usdPerSar: number; // the fixed SAR peg (3.75) — stored per row for audit history
  india24kInrPerGram: number; // derived
  saudi24kSarPerGram: number; // derived
  goldSource: string;
  fxSource: string;
  isLive: boolean;
  delaySeconds: number;
}

export interface CrossMarketComparison {
  indiaPriceInrPerGram: number;
  saudiPriceConvertedInrPerGram: number;
  differenceInrPerGram: number;
  differencePercent: number;
  cheaperMarket: Market;
}

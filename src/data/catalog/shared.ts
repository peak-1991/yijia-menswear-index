import type { BrandOffer, TierId } from "../types";

export type OfferTuple = [brandId: string, low: number, high: number, product: string];

export const toOffers = (tuples: OfferTuple[]): BrandOffer[] =>
  tuples.map(([brandId, low, high, product]) => ({
    brandId,
    price: [low, high] as [number, number],
    product,
  }));

export const offers = (
  entry: OfferTuple[],
  mid: OfferTuple[],
  premium: OfferTuple[],
  luxury: OfferTuple[],
): Record<TierId, BrandOffer[]> => ({
  entry: toOffers(entry),
  mid: toOffers(mid),
  premium: toOffers(premium),
  luxury: toOffers(luxury),
});

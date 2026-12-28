"use client";

import { useMemo, useState } from "react";
import { Clock3, MapPin, Ruler, Store } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { BRAND_MAP } from "@/data/brands";
import { STORES } from "@/data/stores";
import { getTownMeta, sortTowns } from "@/data/towns";
import {
  VENUES,
  VENUE_KIND_LABEL,
  VENUE_KIND_ORDER,
} from "@/data/venues";
import type { VenueKind } from "@/data/types";
import { cn } from "@/lib/utils";

type KindFilter = "all" | VenueKind;

const KIND_BADGE: Record<VenueKind, string> = {
  wholesale: "border-sage/30 bg-sage/10 text-sage",
  mall: "border-camel/25 bg-camel/10 text-camel",
  outlet: "border-ink/20 bg-ink/[0.06] text-ink/80",
  department: "border-camel-bright/40 bg-camel-soft/70 text-ink/75",
};

export function VenuesSection() {
  const [filter, setFilter] = useState<KindFilter>("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? VENUES
        : VENUES.filter((venue) => venue.kind === filter),
    [filter],
  );

  const grouped = useMemo(() => {
    const towns = sortTowns(filtered.map((venue) => venue.town));
    return towns
      .map((town) => ({
        town,
        meta: getTownMeta(town),
        items: filtered.filter((venue) => venue.town === town),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  const storesByVenue = useMemo(() => {
    const map = new Map<string, typeof STORES>();
    for (const store of STORES) {
      if (!store.venueId) continue;
      const list = map.get(store.venueId) ?? [];
      list.push(store);
      map.set(store.venueId, list);
    }
    return map;
  }, []);

  return (
    <section
      id="venues"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-paper-deep/35 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Where to Buy"
          title={
            <>
              东莞男装的
              <span className="text-camel">商圈、市场与商场</span>
            </>
          }
          description="从虎门服装商圈的批发市场，到大朗毛织贸易中心，再到各镇街的购物中心、奥莱与百货。每个场所都附上地址、价格形成方式，以及场内已核实的男装门店。"
        />

        <div
          className="mt-9 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="按场所类型筛选"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              filter === "all"
                ? "border-ink bg-ink text-cream"
                : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
            )}
          >
            全部
            <span className="tabular-nums opacity-70">{VENUES.length}</span>
          </button>
          {VENUE_KIND_ORDER.map((kind) => {
            const count = VENUES.filter((venue) => venue.kind === kind).length;
            const active = filter === kind;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => setFilter(kind)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
                )}
              >
                {VENUE_KIND_LABEL[kind]}
                <span className="tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-12">
          {grouped.map((group) => (
            <div key={group.town}>
              <div className="flex flex-col gap-2 border-b border-ink/10 pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] text-ink">
                    {group.town}
                  </h3>
                  {group.meta.title ? (
                    <span className="rounded-full border border-camel/20 bg-camel-soft/50 px-2.5 py-0.5 text-[11px] font-semibold text-camel">
                      {group.meta.title}
                    </span>
                  ) : null}
                  <span className="text-[11.5px] text-muted-foreground">
                    {group.items.length} 个场所
                  </span>
                </div>
                {group.meta.intro ? (
                  <p className="max-w-2xl text-[12.5px] leading-6 text-muted-foreground sm:text-right">
                    {group.meta.intro}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {group.items.map((venue) => {
                  const linkedStores = storesByVenue.get(venue.id) ?? [];
                  return (
                    <article
                      key={venue.id}
                      id={`venue-${venue.id}`}
                      className="flex scroll-mt-28 flex-col rounded-[1.6rem] border border-ink/10 bg-card p-5 shadow-[0_20px_45px_-40px_rgba(30,27,23,0.6)] transition-colors hover:border-camel/30 sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "inline-flex h-6 items-center rounded-full border px-2.5 text-[10.5px] font-semibold",
                                KIND_BADGE[venue.kind],
                              )}
                            >
                              {VENUE_KIND_LABEL[venue.kind]}
                            </span>
                            <h4 className="text-[20px] font-bold leading-tight tracking-[-0.02em] text-ink">
                              {venue.name}
                            </h4>
                          </div>
                          {venue.en ? (
                            <p className="mt-1 font-serif text-[12px] italic text-muted-foreground">
                              {venue.en}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <p className="mt-3 flex items-start gap-1.5 text-[12.5px] leading-5 text-ink/80">
                        <MapPin
                          className="mt-0.5 size-3.5 shrink-0 text-camel"
                          aria-hidden="true"
                        />
                        {venue.address}
                      </p>

                      {venue.opened || venue.scale ? (
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] text-muted-foreground">
                          {venue.opened ? (
                            <span className="inline-flex items-center gap-1.5">
                              <Clock3 className="size-3.5" aria-hidden="true" />
                              {venue.opened}开业
                            </span>
                          ) : null}
                          {venue.scale ? (
                            <span className="inline-flex items-center gap-1.5">
                              <Ruler className="size-3.5" aria-hidden="true" />
                              {venue.scale}
                            </span>
                          ) : null}
                        </div>
                      ) : null}

                      <p className="mt-3.5 text-pretty text-[13.5px] leading-7 text-ink/80">
                        {venue.intro}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {venue.menswear.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-ink/10 bg-background/70 px-2.5 py-1 text-[11px] font-medium text-ink/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 rounded-2xl border border-ink/10 bg-background/60 px-4 py-3">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-camel">
                          价格怎么形成
                        </p>
                        <p className="mt-1 text-[12.5px] leading-6 text-ink/80">
                          {venue.priceNote}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-1 flex-col justify-end">
                        {linkedStores.length > 0 ? (
                          <div>
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                              <Store className="size-3.5" aria-hidden="true" />
                              场内已核实男装门店
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-1.5">
                              {linkedStores.map((store) => {
                                const brand = BRAND_MAP[store.brandId];
                                return (
                                  <li key={store.id}>
                                    <a
                                      href={`#brand-${store.brandId}`}
                                      className="inline-flex items-center rounded-full border border-camel/20 bg-camel-soft/40 px-2.5 py-1 text-[11.5px] font-medium text-ink/80 transition-colors hover:border-camel/45 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                      title={store.address}
                                    >
                                      {brand?.name ?? store.brandId}
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ) : (
                          <p className="text-[11.5px] leading-5 text-muted-foreground">
                            批发市场以档口为主，没有对应到具体品牌的门店记录；采购时请以现场档口与招牌为准。
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

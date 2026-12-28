"use client";

import { useMemo, useState } from "react";
import { MapPin, Store } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { BRANDS, BRAND_MAP } from "@/data/brands";
import { STORES } from "@/data/stores";
import { TIER_LIST, TIER_MAP } from "@/data/tiers";
import type { TierId } from "@/data/types";
import { cn } from "@/lib/utils";

type TownFilter = "all" | string;
type TierFilter = "all" | TierId;

export function StoresSection() {
  const [town, setTown] = useState<TownFilter>("all");
  const [tier, setTier] = useState<TierFilter>("all");

  const storesByBrand = useMemo(() => {
    const map = new Map<string, typeof STORES>();
    for (const store of STORES) {
      const list = map.get(store.brandId) ?? [];
      list.push(store);
      map.set(store.brandId, list);
    }
    return map;
  }, []);

  const towns = useMemo(() => {
    const counts = new Map<string, number>();
    for (const store of STORES) {
      if (BRAND_MAP[store.brandId]?.scope !== "present") continue;
      counts.set(store.town, (counts.get(store.town) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, []);

  const filteredBrands = useMemo(() => {
    return BRANDS.filter((brand) => {
      if (brand.scope !== "present") return false;
      if (tier !== "all" && brand.tier !== tier) return false;
      const stores = storesByBrand.get(brand.id) ?? [];
      if (town !== "all" && !stores.some((store) => store.town === town)) {
        return false;
      }
      return stores.length > 0;
    });
  }, [tier, town, storesByBrand]);

  const visibleStores = useMemo(() => {
    let count = 0;
    for (const brand of filteredBrands) {
      const stores = storesByBrand.get(brand.id) ?? [];
      count += town === "all"
        ? stores.length
        : stores.filter((store) => store.town === town).length;
    }
    return count;
  }, [filteredBrands, town, storesByBrand]);

  return (
    <section
      id="stores"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Brand Stores"
          title={
            <>
              在东莞能逛到的
              <span className="text-camel">男装门店</span>
            </>
          }
          description="把地图上能检索到的东莞男装门店，按品牌归好类：每个品牌列出所在的镇街、商场或路段与铺位。可以按镇街和档次筛选，规划一条自己的逛街路线。"
        />

        <div className="mt-9 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 w-10 shrink-0 text-[11.5px] font-semibold text-muted-foreground">
              镇街
            </span>
            <button
              type="button"
              onClick={() => setTown("all")}
              aria-pressed={town === "all"}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                town === "all"
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
              )}
            >
              全部
              <span className="tabular-nums opacity-70">
                {towns.reduce((sum, [, count]) => sum + count, 0)}
              </span>
            </button>
            {towns.map(([name, count]) => {
              const active = town === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setTown(name)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
                  )}
                >
                  {name}
                  <span className="tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 w-10 shrink-0 text-[11.5px] font-semibold text-muted-foreground">
              档次
            </span>
            {(
              [
                { id: "all" as const, name: "全部" },
                ...TIER_LIST.map((item) => ({ id: item.id, name: item.name })),
              ] as const
            ).map((option) => {
              const active = tier === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTier(option.id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-8 items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
                  )}
                >
                  {option.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1" aria-live="polite">
              <p className="text-[13px] text-muted-foreground">
            当前显示
            <span className="mx-1 font-semibold tabular-nums text-ink">
              {filteredBrands.length}
            </span>
            个品牌 ·
            <span className="mx-1 font-semibold tabular-nums text-ink">
              {visibleStores}
            </span>
            家门店
            <span className="text-[11.5px]">
              （本地品牌以纯的长安门店见上方本地品牌卡）
            </span>
            {town !== "all" ? (
              <span>
                （仅看<span className="font-medium text-ink/80"> {town} </span>）
              </span>
            ) : null}
          </p>
          {town !== "all" || tier !== "all" ? (
            <button
              type="button"
              onClick={() => {
                setTown("all");
                setTier("all");
              }}
              className="text-[12px] font-semibold text-camel underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              清除筛选
            </button>
          ) : null}
        </div>

        {filteredBrands.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-ink/15 bg-card/60 px-5 py-10 text-center">
            <p className="text-[14.5px] font-semibold text-ink">
              这个组合下暂时没有收录的门店
            </p>
            <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-6 text-muted-foreground">
              东莞各镇街的品牌分布并不均匀：高端档目前只在虎门、松山湖与滨海湾有记录，中端档更多分布在中心城区与虎门、厚街、大朗等镇街。换一个镇街或档次看看。
            </p>
            <button
              type="button"
              onClick={() => {
                setTown("all");
                setTier("all");
              }}
              className="mt-4 inline-flex h-9 items-center rounded-full bg-ink px-4 text-[12px] font-semibold text-cream transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              查看全部门店
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredBrands.map((brand) => {
              const tierMeta = TIER_MAP[brand.tier];
              const stores = (storesByBrand.get(brand.id) ?? []).filter(
                (store) => town === "all" || store.town === town,
              );
              return (
                <article
                  key={brand.id}
                  id={`brand-${brand.id}`}
                  className="flex scroll-mt-28 flex-col rounded-[1.6rem] border border-ink/10 bg-card p-5 shadow-[0_20px_45px_-40px_rgba(30,27,23,0.6)] transition-colors hover:border-camel/30 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h3 className="text-[21px] font-bold leading-tight tracking-[-0.02em] text-ink">
                          {brand.name}
                        </h3>
                        {brand.en && brand.en !== brand.name ? (
                          <span className="font-serif text-[12px] italic uppercase tracking-[0.1em] text-muted-foreground">
                            {brand.en}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[11.5px] text-muted-foreground">
                        {brand.origin}
                        <span className="mx-1.5 text-ink/20">·</span>
                        {brand.scope === "local" ? "东莞本地品牌" : "在莞有门店"}
                      </p>
                    </div>
                    <span
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 px-2.5 py-1 text-[10.5px] font-semibold text-ink/80"
                      style={{ backgroundColor: `${tierMeta.soft}99` }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: tierMeta.color }}
                        aria-hidden="true"
                      />
                      {tierMeta.name}
                    </span>
                  </div>

                  <p className="mt-3 text-pretty text-[13px] leading-6 text-ink/75">
                    {brand.intro}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(brand.lines ?? []).map((line) => (
                      <span
                        key={line}
                        className="rounded-full border border-ink/10 bg-background/70 px-2.5 py-0.5 text-[11px] font-medium text-ink/70"
                      >
                        {line}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex-1 rounded-2xl border border-ink/10 bg-background/55 p-3.5 sm:p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      <Store className="size-3.5" aria-hidden="true" />
                      东莞门店 {stores.length} 家
                    </p>
                    <ul className="mt-2.5 space-y-2.5">
                      {stores.map((store) => {
                        const venue = store.venueId
                          ? { id: store.venueId }
                          : undefined;
                        return (
                          <li
                            key={store.id}
                            className="flex items-start justify-between gap-3 text-[12.5px] leading-5"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-ink/90">
                                {store.place}
                              </p>
                              <p className="mt-0.5 flex items-start gap-1 text-muted-foreground">
                                <MapPin
                                  className="mt-0.5 size-3 shrink-0 text-camel/80"
                                  aria-hidden="true"
                                />
                                <span>
                                  {store.town} · {store.address}
                                </span>
                              </p>
                            </div>
                            {venue ? (
                              <a
                                href={`#venue-${venue.id}`}
                                className="mt-0.5 shrink-0 rounded-full border border-ink/10 bg-card px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground transition-colors hover:border-camel/40 hover:text-camel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                title="查看所在场所"
                              >
                                看场所
                              </a>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-7 max-w-4xl text-[11.5px] leading-5 text-muted-foreground">
          口径说明：门店记录共 {STORES.length} 条（含本地品牌以纯的 1 条，见上方品牌卡），来自 2026 年 12 月对 360 地图商户 POI 的检索与人工整理，地址保留地图上的路段 / 商场 / 铺位写法；只收录能确认销售男装的品牌与门店（女装、童装专门店未收录）。地图信息可能滞后于实际经营调整，出发前建议再查一次品牌官方门店查询或地图营业状态。
        </p>
      </div>
    </section>
  );
}

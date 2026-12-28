"use client";

import { CATEGORY_ICONS } from "@/components/category-icon";
import { CitySelect, ItemSelect } from "@/components/selectors";
import { Button } from "@/components/ui/button";
import { CATEGORIES, getProductsByCategory } from "@/data/catalog";
import { PRICE_CHANNEL_SUMMARY, PRICE_SOURCES } from "@/data/sources";
import { TIERS } from "@/data/tiers";
import type { CategoryId, City, CityId, Product, TierId } from "@/data/types";
import {
  formatPrice,
  formatRange,
  type AvailableTierPricing,
  type ItemPricing,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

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
  const products = getProductsByCategory(item.categoryId);

  const handleCategoryChange = (nextCategory: CategoryId) => {
    if (nextCategory === item.categoryId) return;
    const first = getProductsByCategory(nextCategory)[0];
    if (first) onItemChange(first.id);
  };

  return (
    <section
      id="explorer"
      className="relative border-t border-ink/[0.08] bg-paper pt-5 pb-16 sm:pt-6 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* ── One filter card, scoping everything below ── */}
        <div className="rounded-[1.5rem] border border-ink/10 bg-card p-4 shadow-[0_20px_50px_-38px_rgba(30,27,23,0.45)] sm:p-5">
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

          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-ink/[0.07] pt-4">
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

          {/* ── Price basis: recent 3 months ── */}
          <div className="mt-4 flex flex-col gap-2 border-t border-ink/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] leading-6 text-muted-foreground">
              到手参考价按近 3 个月公开零售参考价整理；不计季度与活动折扣。
            </p>
            <span className="shrink-0 self-start rounded-full border border-ink/10 bg-background px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground sm:self-auto">
              价格口径：近 3 个月 · 更新至 2026.12
            </span>
          </div>
        </div>

        {/* ── Tier cards ── */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {pricing.tiers.map((tierPricing) =>
            tierPricing.available ? (
              <TierCard key={tierPricing.tier} tierPricing={tierPricing} />
            ) : (
              <UnavailableTierCard
                key={tierPricing.tier}
                tierId={tierPricing.tier}
              />
            ),
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-ink/10 bg-card/70 px-4 py-3.5 text-[11.5px] leading-5 text-muted-foreground">
          <span className="font-semibold text-ink/80">参考数据源：</span>
          {PRICE_CHANNEL_SUMMARY}；已核对 {PRICE_SOURCES.length} 个品牌官网 / 旗舰店与比价渠道，价格按近 3
          个月公开零售区间人工整理，非实时报价。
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
}: {
  tierPricing: AvailableTierPricing;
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
                  title={`${primary} 近 3 个月参考价 ${formatRange(offer.price)} → 到手参考价 ${formatRange(offer.adjustedPrice)}`}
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

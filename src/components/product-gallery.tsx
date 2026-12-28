"use client";

import { ArrowUpRight } from "lucide-react";
import { CATEGORY_ICONS } from "@/components/category-icon";
import { SectionHeading } from "@/components/section-heading";
import { CATEGORIES, PRODUCTS, getProductsByCategory } from "@/data/catalog";
import { SEASONS } from "@/data/seasons";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  itemId: string;
  onSelect: (itemId: string) => void;
}

export function ProductGallery({ itemId, onSelect }: ProductGalleryProps) {
  return (
    <section
      id="atlas"
      className="relative border-t border-ink/[0.08] bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Product Atlas"
          title={
            <>
              品类图鉴，
              <span className="text-camel">按图找价</span>
            </>
          }
          description={`${CATEGORIES.length} 大类、${PRODUCTS.length} 个细分品类的示例图，每张卡片标注应季类型（仅作品类属性，不参与价格计算）。点击任意卡片，回到上方查看该品类的三档到手参考价，只采用东莞有店品牌。`}
        />

        <div className="mt-10 space-y-12">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const products = getProductsByCategory(category.id);
            return (
              <div
                key={category.id}
                id={`atlas-${category.id}`}
                className="scroll-mt-24"
              >
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5 border-b border-ink/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-ink text-cream">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-[19px] font-bold tracking-tight text-ink">
                      {category.name}
                    </h3>
                    <span className="font-serif text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                      {category.en}
                    </span>
                  </div>
                  <p className="flex items-center gap-2 text-[12px] text-muted-foreground">
                    <span className="hidden sm:inline">{category.blurb}</span>
                    <span className="rounded-full bg-ink/[0.055] px-2 py-0.5 text-[10.5px] font-semibold tabular-nums text-ink/70">
                      {products.length} 个品类
                    </span>
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                  {products.map((product) => {
                    const active = product.id === itemId;
                    const season = SEASONS[product.season];
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => onSelect(product.id)}
                        aria-pressed={active}
                        aria-label={`查看${product.name}的价格参考`}
                        className={cn(
                          "group flex flex-col rounded-2xl p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                          active ? "bg-ink text-cream" : "hover:bg-card",
                        )}
                      >
                        <div
                          className={cn(
                            "relative overflow-hidden rounded-xl border bg-card",
                            active ? "border-cream/20" : "border-ink/10",
                          )}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={`${product.name}示意图`}
                            width={360}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-ink/70 px-1.5 py-0.5 text-[9px] font-medium text-cream backdrop-blur-sm">
                            {season.name}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between gap-1 px-1">
                          <span className="truncate text-[13px] font-semibold leading-5">
                            {product.name}
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-70",
                              active && "opacity-70",
                            )}
                            aria-hidden="true"
                          />
                        </div>
                        <span
                          className={cn(
                            "truncate px-1 pb-1 font-serif text-[11px] italic leading-4",
                            active ? "text-cream-muted" : "text-muted-foreground",
                          )}
                        >
                          {product.en}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-[11px] leading-5 text-muted-foreground/85">
          图片说明：以上为品类示意图，取自公开网络商品图片，仅用于说明品类外观，与页面价格区间无对应关系；版权归原品牌与发布方所有。
        </p>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { cn } from "@/lib/utils";
import { POPULAR_QUERIES, searchAll } from "@/lib/search";

interface SearchSectionProps {
  onSelectProduct: (itemId: string) => void;
}

export function SearchSection({ onSelectProduct }: SearchSectionProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const results = useMemo(() => searchAll(trimmed), [trimmed]);

  return (
    <section
      id="search"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-paper-deep/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Search Dongguan"
          title={
            <>
              搜男装品类，
              <span className="text-camel">直接查三档参考价</span>
            </>
          }
          description="输入「羽绒服」「衬衫」「冲锋衣」「牛仔裤」等词，第一条结果就是该品类的三档到手参考价，点击直接跳到查价模块。"
        />

        <div className="mt-9 max-w-3xl">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-camel sm:left-5"
              aria-hidden="true"
            />
            <label htmlFor="dg-search" className="sr-only">
              搜索男装细分品类
            </label>
            <input
              id="dg-search"
              type="text"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setQuery("");
              }}
              placeholder="搜品类，如：羽绒服、衬衫、冲锋衣、牛仔裤"
              className="h-14 w-full rounded-2xl border border-ink/12 bg-card pl-12 pr-12 text-[15px] text-ink shadow-[0_18px_40px_-30px_rgba(30,27,23,0.55)] outline-none transition-colors placeholder:text-muted-foreground/75 focus:border-camel/50 focus:ring-2 focus:ring-camel/20 sm:pl-14 sm:text-[16px]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清空搜索"
                className="absolute right-3.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-ink/[0.06] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-4"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11.5px] font-medium text-muted-foreground">
              试试搜
            </span>
            {POPULAR_QUERIES.map((keyword) => {
              const active = trimmed === keyword;
              return (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => setQuery(keyword)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/12 bg-card/70 text-ink/75 hover:border-camel/40 hover:text-ink",
                  )}
                >
                  {keyword}
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-8">
            {!trimmed ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-ink/10 bg-card/75 px-4 py-3.5 text-[12px] leading-5 text-muted-foreground">
                <span className="text-[13px] font-semibold text-ink">
                  {PRODUCTS.length} 个男装细分品类
                </span>
                <span>{CATEGORIES.length} 大类</span>
                <span>入门 / 中端 / 高端三档到手参考价</span>
                <span>只取东莞有已核实门店的品牌</span>
              </div>
            ) : results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-ink/15 bg-card/60 px-5 py-8 text-center">
                <p className="text-[14.5px] font-semibold text-ink">
                  没有找到与「{trimmed}」相关的品类
                </p>
                <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-6 text-muted-foreground">
                  可以换个更短的关键词，比如只搜「衬衫」「冲锋衣」「羽绒服」，或者试试上方的热门品类。
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-[13px] text-muted-foreground">
                    与
                    <span className="mx-1 font-semibold text-ink">
                      「{trimmed}」
                    </span>
                    相关的品类
                    <span className="ml-1.5 font-semibold tabular-nums text-ink">
                      {results.length}
                    </span>
                    条
                  </p>
                  <p className="text-[11px] text-muted-foreground/85">
                    点击品类跳转到查价模块
                  </p>
                </div>

                <ul className="mt-4 divide-y divide-ink/[0.07] overflow-hidden rounded-2xl border border-ink/10 bg-card/85">
                  {results.map((result) => (
                    <li key={result.id}>
                      <a
                        href="#explorer"
                        onClick={(event) => {
                          event.preventDefault();
                          onSelectProduct(result.itemId);
                        }}
                        className="group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-camel-soft/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:items-center sm:gap-4 sm:px-5"
                      >
                        <span className="mt-0.5 inline-flex h-6 shrink-0 items-center rounded-full border border-ink/20 bg-ink px-2.5 text-[10.5px] font-semibold text-cream sm:mt-0">
                          品类查价
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-[14.5px] font-semibold text-ink">
                              {result.title}
                            </span>
                            {result.meta && result.meta !== result.title ? (
                              <span className="font-serif text-[11.5px] italic text-muted-foreground">
                                {result.meta}
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-0.5 block text-[12px] font-medium text-camel">
                            {result.subtitle}
                          </span>
                          <span className="mt-0.5 line-clamp-2 block text-[12px] leading-5 text-muted-foreground">
                            {result.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="mt-1 size-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-camel sm:mt-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

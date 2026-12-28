"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import {
  POPULAR_QUERIES,
  SEARCH_KIND_LABEL,
  countDocsByKind,
  searchAll,
  type SearchKind,
} from "@/lib/search";

const KIND_STYLE: Record<SearchKind, string> = {
  item: "border-ink/20 bg-ink text-cream",
  brand: "border-camel/25 bg-camel/10 text-camel",
  venue: "border-sage/25 bg-sage/10 text-sage",
  store: "border-ink/15 bg-ink/[0.055] text-ink/80",
  town: "border-camel-bright/30 bg-camel-soft/70 text-ink/75",
};

interface SearchSectionProps {
  onSelectProduct: (itemId: string) => void;
}

export function SearchSection({ onSelectProduct }: SearchSectionProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const counts = useMemo(() => countDocsByKind(), []);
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
              搜品类、品牌、
              <span className="text-camel">镇街与商场</span>
            </>
          }
          description="核心是 96 个男装细分品类的查价：输入「羽绒服」「衬衫」「运动鞋」「西装」等词，第一条结果就是该品类的三档参考价，点击直接跳到查价模块；也可以搜品牌、镇街或商场，如「优衣库」「虎门」「奥莱」「九牧王」。"
        />

        <div className="mt-9 max-w-3xl">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-camel sm:left-5"
              aria-hidden="true"
            />
            <label htmlFor="dg-search" className="sr-only">
              搜索东莞男装品牌、品类、镇街、商场或门店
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
              placeholder="搜品类、品牌、镇街或商场，如：羽绒服、优衣库、虎门"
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
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {(
                  [
                    ["item", counts.item, "男装品类", "点击直接查三档价格"],
                    ["brand", counts.brand, "品牌", "本地 + 在莞有门店"],
                    ["venue", counts.venue, "场所", "市场 / 商场 / 奥莱 / 百货"],
                    ["store", counts.store, "门店", "地图可检索到的记录"],
                    ["town", counts.town, "镇街", "含园区与镇街"],
                  ] as const
                ).map(([kind, value, label, hint]) => (
                  <div
                    key={kind}
                    className="rounded-2xl border border-ink/10 bg-card/75 px-4 py-3.5"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-[26px] font-bold leading-none tracking-[-0.03em] text-ink">
                        {value}
                      </span>
                      <span className="text-[12.5px] font-semibold text-ink/80">
                        {label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-4 text-muted-foreground">
                      {hint}
                    </p>
                  </div>
                ))}
                <p className="col-span-2 text-[12px] leading-5 text-muted-foreground sm:col-span-5">
                  支持多关键词组合，例如「羽绒服 东莞」「衬衫 海澜之家」「商务 厚街」「运动 万达」；搜品类结果点击后会在上方查价模块选中该品类，搜索不区分大小写。
                </p>
              </div>
            ) : results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-ink/15 bg-card/60 px-5 py-8 text-center">
                <p className="text-[14.5px] font-semibold text-ink">
                  没有找到与「{trimmed}」相关的记录
                </p>
                <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-6 text-muted-foreground">
                  本站只收录东莞的男装品牌、市场、商场与门店。可以换个更短的关键词，比如只搜「虎门」「奥莱」「衬衫」，或者试试右上方的热门词。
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
                    相关的记录
                    <span className="ml-1.5 font-semibold tabular-nums text-ink">
                      {results.length}
                    </span>
                    条
                  </p>
                  <p className="text-[11px] text-muted-foreground/85">
                    点击结果跳转到对应卡片
                  </p>
                </div>

                <ul className="mt-4 divide-y divide-ink/[0.07] overflow-hidden rounded-2xl border border-ink/10 bg-card/85">
                  {results.map((result) => (
                    <li key={result.id}>
                      <a
                        href={result.href}
                        onClick={
                          result.kind === "item" && result.itemId
                            ? (event) => {
                                event.preventDefault();
                                onSelectProduct(result.itemId as string);
                              }
                            : undefined
                        }
                        className="group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-camel-soft/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:items-center sm:gap-4 sm:px-5"
                      >
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-6 shrink-0 items-center rounded-full border px-2.5 text-[10.5px] font-semibold sm:mt-0",
                            KIND_STYLE[result.kind],
                          )}
                        >
                          {SEARCH_KIND_LABEL[result.kind]}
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

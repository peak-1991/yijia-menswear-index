import { ExternalLink, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { LOCAL_BRANDS } from "@/data/brands";
import { SOURCE_MAP } from "@/data/sources";
import { TIER_MAP } from "@/data/tiers";

export function LocalBrandsSection() {
  return (
    <section
      id="local-brands"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Made in Dongguan"
          title={
            <>
              东莞土生土长的
              <span className="text-camel">男装品牌</span>
            </>
          }
          description="从虎门起家的四个本地服装 / 鞋履品牌。它们有的已发展成多品牌集团，有的仍以制造与批发见长——都能在东莞找到真实的公司或门店落点。"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {LOCAL_BRANDS.map((brand, index) => {
            const tier = TIER_MAP[brand.tier];
            return (
              <article
                key={brand.id}
                id={`brand-${brand.id}`}
                className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-card p-6 shadow-[0_24px_50px_-42px_rgba(30,27,23,0.55)] transition-colors hover:border-camel/30 sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full opacity-70 blur-3xl"
                  style={{ backgroundColor: tier.soft }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-[20px] italic leading-none text-camel">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                      {brand.name}
                    </h3>
                    <span className="font-serif text-[13px] italic uppercase tracking-[0.12em] text-muted-foreground">
                      {brand.en}
                    </span>
                  </div>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 bg-background/70 px-2.5 py-1 text-[10.5px] font-semibold text-ink/75">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: tier.color }}
                      aria-hidden="true"
                    />
                    {tier.name}
                  </span>
                </div>

                <div className="relative mt-4 flex flex-col gap-1 text-[12px] leading-5 text-muted-foreground">
                  <p>
                    <span className="font-semibold text-ink/80">
                      {brand.founded} 年创立
                    </span>
                    <span className="mx-2 text-ink/20">·</span>
                    {brand.origin}
                  </p>
                  <p>{brand.company}</p>
                </div>

                <p className="relative mt-4 text-pretty text-[14px] leading-7 text-ink/80">
                  {brand.intro}
                </p>

                <div className="relative mt-4 flex flex-wrap gap-1.5">
                  {(brand.lines ?? []).map((line) => (
                    <span
                      key={line}
                      className="rounded-full border border-ink/10 bg-background/65 px-2.5 py-1 text-[11px] font-medium text-ink/70"
                    >
                      {line}
                    </span>
                  ))}
                </div>

                {brand.localFootprint ? (
                  <div className="relative mt-5 flex items-start gap-2.5 rounded-2xl border border-camel/15 bg-camel-soft/40 px-4 py-3.5">
                    <MapPin
                      className="mt-0.5 size-4 shrink-0 text-camel"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-camel">
                        在东莞的落点
                      </p>
                      <p className="mt-1 text-[12.5px] leading-6 text-ink/80">
                        {brand.localFootprint}
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="relative mt-5 flex flex-1 items-end justify-between gap-3 border-t border-ink/10 pt-4">
                  <span className="text-[11px] leading-4 text-muted-foreground">
                    资料来源：
                    {(brand.sourceIds ?? [])
                      .map((id) => SOURCE_MAP[id]?.name ?? id)
                      .join(" / ")}
                  </span>
                  {brand.site ? (
                    <a
                      href={brand.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full text-[12px] font-semibold text-camel transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      访问官网
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      暂无可用官网
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-[11.5px] leading-5 text-muted-foreground">
          说明：以上仅收录东莞本地、且有男装 / 男鞋业务的品牌；以女装或童装为主营的品牌未列入。依米奴、松鹰、新虎威目前未检索到可确认在营的独立零售门店，因此只做品牌介绍，不计入门店清单。
        </p>
      </div>
    </section>
  );
}

import { Building2, Globe, Info, Tag, Store } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { BRANDS } from "@/data/brands";
import { TIER_LIST } from "@/data/tiers";

const CHANNELS = [
  {
    icon: Store,
    name: "批发市场",
    where: "虎门富民时装城、黄河时装城、大朗毛织贸易中心",
    how: "档口报价，批量越大单价越低；现货、拿货价与零售价并存。适合想找源头款、愿意花时间挑档口的人。",
  },
  {
    icon: Tag,
    name: "奥特莱斯",
    where: "万江龙湾奥特莱斯、南城旺南奥特莱斯",
    how: "过季款、专供款与库存折扣，通常低于正价店；款式和尺码不全属常态，买之前先确认退换规则。",
  },
  {
    icon: Building2,
    name: "购物中心 / 百货",
    where: "民盈·国贸城、松山湖万象汇、各镇街万达与天虹",
    how: "品牌正价零售为主，吊牌价全国统一，差别在商场与品牌自己的满减、店庆和员工折扣。",
  },
  {
    icon: Globe,
    name: "品牌官方渠道",
    where: "品牌官网、官方小程序与旗舰店",
    how: "全国统一标价，方便在去门店前核对同款吊牌价；不同渠道的赠品、会员价与退换政策可能有差别。",
  },
];

export function TiersSection() {
  return (
    <section
      id="tiers"
      className="relative scroll-mt-20 border-t border-ink/[0.08] bg-paper-deep/35 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Price Positioning"
          title={
            <>
              不报虚价，
              <span className="text-camel">先看懂价格坐标</span>
            </>
          }
          description="东莞男装的价格大致由两件事决定：品牌处在哪一档，以及你在哪种渠道买。下面是收录品牌的档次分布，以及四类渠道的价格形成方式——都是定性判断，不给你一个拍脑袋的数字。"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {TIER_LIST.map((tier) => {
            const brands = BRANDS.filter(
              (brand) => brand.scope && brand.tier === tier.id,
            );
            return (
              <article
                key={tier.id}
                className="flex flex-col overflow-hidden rounded-[1.6rem] border border-ink/10 bg-card shadow-[0_24px_50px_-44px_rgba(30,27,23,0.6)]"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: tier.color }}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className="font-serif text-[18px] italic"
                        style={{ color: tier.color }}
                      >
                        {String(tier.index).padStart(2, "0")}
                      </span>
                      <h3 className="text-[22px] font-bold tracking-[-0.02em] text-ink">
                        {tier.name}
                      </h3>
                    </div>
                    <span className="font-serif text-[12px] italic uppercase tracking-[0.14em] text-muted-foreground">
                      {tier.en}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-[12.5px] font-semibold"
                    style={{ color: tier.color }}
                  >
                    {tier.tagline}
                  </p>
                  <p className="mt-3 text-pretty text-[13px] leading-6 text-ink/75">
                    {tier.description}
                  </p>

                  <div className="mt-5 border-t border-ink/10 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {brands.length} 个收录品牌
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {brands.map((brand) => (
                        <li key={brand.id}>
                          <a
                            href={`#brand-${brand.id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-background/70 px-2.5 py-1 text-[11.5px] font-medium text-ink/75 transition-colors hover:border-camel/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {brand.scope === "local" ? (
                              <span
                                className="size-1.5 rounded-full bg-camel"
                                title="东莞本地品牌"
                                aria-hidden="true"
                              />
                            ) : null}
                            {brand.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[19px] font-bold tracking-[-0.02em] text-ink">
              同一档品牌，换个渠道买价格也不同
            </h3>
            <p className="text-[11.5px] text-muted-foreground">
              四类渠道在东莞的对应地点与价格逻辑
            </p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.name}
                  className="flex flex-col rounded-[1.5rem] border border-ink/10 bg-card p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-ink text-cream">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h4 className="text-[15.5px] font-bold text-ink">
                      {channel.name}
                    </h4>
                  </div>
                  <p className="mt-3 text-[11.5px] leading-5 text-camel">
                    {channel.where}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-6 text-ink/75">
                    {channel.how}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-[1.5rem] border border-camel/20 bg-camel-soft/40 px-5 py-4 sm:px-6">
          <Info className="mt-0.5 size-4 shrink-0 text-camel" aria-hidden="true" />
          <p className="text-[12.5px] leading-6 text-ink/80">
            <span className="font-semibold text-ink">为什么一个价格数字都不给？</span>
            东莞门店的吊牌价、活动价、会员价与奥莱折扣随时在变，我们拿不到覆盖所有门店的实时成交数据。与其编一个看似精确的区间，不如把「什么档次、在哪里买、价格怎么形成」说清楚；具体金额请以门店吊牌和品牌官方渠道为准。
          </p>
        </div>
      </div>
    </section>
  );
}

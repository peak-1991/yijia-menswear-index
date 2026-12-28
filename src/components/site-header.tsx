"use client";

import { MapPin } from "lucide-react";

const NAV_LINKS = [
  { href: "#search", label: "搜索" },
  { href: "#explorer", label: "品类查价" },
  { href: "#atlas", label: "品类图鉴" },
  { href: "#local-brands", label: "本地品牌" },
  { href: "#venues", label: "商圈市场" },
  { href: "#stores", label: "男装门店" },
  { href: "#sources", label: "数据来源" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.08] bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="衣价志 · 回到顶部"
        >
          <span className="flex size-9 items-center justify-center rounded-[11px] bg-ink text-cream shadow-[0_6px_16px_-8px_rgba(30,27,23,0.6)] transition-transform duration-300 group-hover:-rotate-3">
            <span className="text-[17px] font-bold leading-none">衣</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-bold tracking-[-0.02em] text-ink">
              衣价志
            </span>
            <span className="mt-1.5 font-serif text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Dongguan Menswear
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="页面导航"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-ink/[0.05] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 text-[11px] font-medium text-muted-foreground xl:inline-flex">
            <span className="size-1.5 rounded-full bg-sage" aria-hidden="true" />
            2026.12 整理 · 人工核实
          </span>
          <span
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/10 bg-card/85 px-3.5 text-[13px] font-semibold text-ink shadow-[0_1px_0_rgba(30,27,23,0.04)]"
            title="本站仅适配东莞市"
          >
            <MapPin className="size-3.5 text-camel" aria-hidden="true" />
            东莞
          </span>
        </div>
      </div>
    </header>
  );
}

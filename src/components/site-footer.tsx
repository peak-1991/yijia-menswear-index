const FOOTER_LINKS = [
  { href: "#explorer", label: "品类查价" },
  { href: "#atlas", label: "品类图鉴" },
  { href: "#compare", label: "档次对比" },
  { href: "#cities", label: "城市系数" },
  { href: "#sources", label: "数据口径" },
  { href: "#faq", label: "常见问题" },
  { href: "#top", label: "回到顶部" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/[0.08] bg-paper-deep/55">
      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="衣价志 · 回到顶部"
            >
              <span className="flex size-9 items-center justify-center rounded-[11px] bg-ink text-cream">
                <span className="text-[17px] font-bold leading-none">衣</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[17px] font-bold tracking-[-0.02em] text-ink">
                  衣价志
                </span>
                <span className="mt-1.5 font-serif text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Menswear Index
                </span>
              </span>
            </a>
            <p className="mt-4 text-[12.5px] leading-6 text-muted-foreground">
              一件男装，四档价格，一座城市的分量，再叠加季度与活动的折扣节奏。价格参考工具，非实时报价，不构成购买要约；品类图片来自公开网络，版权归原品牌与发布方所有。
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-[12.5px] sm:grid-cols-3"
            aria-label="页脚导航"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="w-fit text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink/10 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 衣价志 · Menswear Price Index</span>
          <span>数据更新 2026.12 · 季度抓取快照 2026-Q4 · 实际价格以品牌官方渠道为准</span>
        </div>
      </div>
    </footer>
  );
}

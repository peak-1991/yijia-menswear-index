import { PRODUCTS } from "@/data/catalog";

const FOOTER_LINKS = [
  { href: "#search", label: "品类 / 品牌搜索" },
  { href: "#explorer", label: "品类查价" },
  { href: "#atlas", label: "品类图鉴" },
  { href: "#local-brands", label: "东莞本地品牌" },
  { href: "#venues", label: "商圈与商场" },
  { href: "#stores", label: "男装门店" },
  { href: "#tiers", label: "价格坐标" },
  { href: "#sources", label: "数据来源与口径" },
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
                  Dongguan Menswear
                </span>
              </span>
            </a>
            <p className="mt-4 text-[12.5px] leading-6 text-muted-foreground">
              只写东莞，只写男装。核心是 {PRODUCTS.length} 个男装细分品类的三档到手参考价：只采用在东莞有已核实门店的品牌，到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数，不计季度与活动折扣；某档暂无东莞在售样本时如实标注「暂无参考」。再以东莞真实品牌、市场、商场与门店为落点。价格带为参考估算，不是实时报价，不构成购买要约；品牌名称与商标归各自权利人所有。
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-[12.5px] sm:grid-cols-3"
            aria-label="页脚导航"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-fit text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink/10 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 衣价志 · Dongguan Menswear Price Index</span>
          <span>价格参考更新至 2026.12 · 东莞品牌 / 门店来自官网与地图核实 · 价格与营业状态以品牌官方和门店现场为准</span>
        </div>
      </div>
    </footer>
  );
}

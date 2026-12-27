import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "衣价志 · 男装价格参考",
  description:
    "覆盖 9 大类、96 个男装细分品类、3 个档次、183 个参考品牌与 10 座城市系数，叠加季度与 618 / 双11 / 双12 等活动折扣，并按季度抓取公开在售样本。以东莞为默认城市，查看不同档次与地区的男装价格差异。",
  keywords: [
    "男装价格",
    "男装档次",
    "东莞男装",
    "羽绒服价格",
    "通勤腕表价格",
    "西装价格",
    "男装品牌",
    "城市价格系数",
    "季度价格",
    "双11男装",
    "男装折扣",
  ],
  openGraph: {
    title: "衣价志 · 男装价格参考",
    description:
      "一件男装，三档价格，一座城市的分量。查看 96 个男装品类在不同档次、城市、季度与活动下的价格参考。",
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <TooltipProvider delayDuration={120}>{children}</TooltipProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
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

const CATEGORY_NAMES = CATEGORIES.map((category) => category.name).join(" / ");

export const metadata: Metadata = {
  title: "衣价志 · 东莞男装价格参考",
  description: `只适配东莞、只写男装：${CATEGORIES.length} 大类（${CATEGORY_NAMES}）、${PRODUCTS.length} 个男装细分品类、入门 / 中端 / 高端三档价格参考。每个档位只采用在东莞有已核实门店的品牌，到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数，不计季度与活动折扣；参考渠道覆盖品牌官网 / 官方小程序、天猫、京东、唯品会、奥莱、得物、识货、什么值得买、中关村在线、抖音商城与线下门店。同时收录东莞本地男装品牌（以纯、松鹰、依米奴、新虎威）与在莞有门店的男装品牌、虎门与大朗的批发市场、各镇街商场与地图可核实门店。`,
  keywords: [
    "东莞男装",
    "男装价格",
    "男装品类",
    "外套价格",
    "上装价格",
    "裤装价格",
    "羽绒服价格",
    "冲锋衣价格",
    "衬衫价格",
    "牛仔裤价格",
    "东莞城市系数",
    "男装品牌",
    "虎门服装",
    "虎门富民时装城",
    "大朗毛织",
    "东莞男装门店",
    "以纯",
    "松鹰",
    "依米奴",
    "新虎威",
  ],
  openGraph: {
    title: "衣价志 · 东莞男装价格参考",
    description: `近 3 个月公开零售参考价 × 东莞城市系数；只采用东莞有店品牌，不计季度与活动折扣。附 ${PRODUCTS.length} 个男装细分品类（${CATEGORY_NAMES}）查价、东莞本地品牌与真实门店。`,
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

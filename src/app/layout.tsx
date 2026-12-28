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
  title: "衣价志 · 东莞男装价格参考",
  description:
    "只适配东莞、只写男装：96 个男装细分品类、9 大类、入门 / 中端 / 高端三档价格参考。每个档位只采用在东莞有已核实门店的品牌，到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数，不计季度与活动折扣；某档暂无东莞在售样本时如实标注，不拿外地品牌充数。同时收录东莞本地男装品牌（以纯、松鹰、依米奴、新虎威）、63 个在莞有门店男装品牌、虎门与大朗的批发市场、各镇街商场与地图可核实门店，支持品类与品牌关键词搜索。",
  keywords: [
    "东莞男装",
    "男装价格",
    "男装品类",
    "羽绒服价格",
    "西装价格",
    "运动鞋价格",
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
    description:
      "近 3 个月公开零售参考价 × 东莞城市系数；只采用东莞有店品牌，不计季度与活动折扣。附 96 个男装品类查价、东莞本地品牌、市场、商场与真实门店。",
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

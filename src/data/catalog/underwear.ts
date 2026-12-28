import type { ProductDraft } from "../types";
import { offers } from "./shared";

/**
 * 内衣家居：内裤、保暖内衣、背心、家居服、睡衣与浴袍
 * 报价品牌只保留在东莞有已核实门店的品牌（data/brands.ts 中带 scope 者）；
 * 某档在东莞暂无在售样本时保留空数组，由定价引擎与页面标注「暂无参考」，不引用外地品牌充数。
 */
export const UNDERWEAR: ProductDraft[] = [
  {
    id: "boxers",
    categoryId: "underwear",
    name: "内裤",
    en: "BOXERS",
    unit: "条",
    season: "all",
    blurb: "从基础棉质到丝光棉、莫代尔，面料与剪裁决定舒适度。",
    drivers: ["棉 / 莫代尔 / 丝光棉", "剪裁（平角 / 三角）", "腰带设计", "产地"],
    tip: "日常选 95% 精梳棉或莫代尔混纺，腰带不勒、裤腿不卷边最重要。高端档胜在纱线与做工，按需升级即可。",
    offers: offers(
      [
        ["uniqlo", 39, 99, "AIRism / 棉质平角内裤"],
        ["threegun", 29, 79, "精梳棉平角裤"],
      ],
      [
        ["ck", 120, 290, "棉质 / 弹力平角裤"],
      ],
      []
    ),
  },
  {
    id: "thermal",
    categoryId: "underwear",
    name: "保暖内衣",
    en: "THERMAL BASE LAYER",
    unit: "套",
    season: "aw",
    blurb: "秋衣秋裤与功能打底，发热纤维、克重与贴身度决定保暖效果。",
    drivers: ["发热纤维（粘纤 / 腈纶）", "克重", "贴身剪裁", "是否含羊毛"],
    tip: "南方过冬选轻薄发热纤维即可；北方或户外选含羊毛 / 抓绒加厚款。注意领口与袖口是否贴合，太松会漏风。",
    offers: offers(
      [
        ["uniqlo", 99, 249, "HEATTECH 发热内衣套装"],
        ["threegun", 79, 199, "棉质 / 发热纤维秋衣套装"],
      ],
      [
        ["ck", 290, 590, "弹力贴身打底套装"],
      ],
      []
    ),
  },
  {
    id: "tank-undershirt",
    categoryId: "underwear",
    name: "背心",
    en: "TANK TOP",
    unit: "件",
    season: "ss",
    blurb: "打底背心与汗衫，棉质、莫代尔与罗纹织法决定舒适度，夏季与叠穿都用得上。",
    drivers: ["精梳棉 / 莫代尔", "罗纹织法", "领口与袖笼", "是否修身"],
    tip: "选领口不易松垮的二本针罗纹款；白色打底容易透，正式场合选 V 领。",
    offers: offers(
      [
        ["uniqlo", 59, 129, "AIRism 棉质背心"],
        ["threegun", 39, 99, "精梳棉罗纹背心"],
      ],
      [
        ["ck", 120, 290, "棉质罗纹背心"],
      ],
      []
    ),
  },
  {
    id: "loungewear",
    categoryId: "underwear",
    name: "家居服",
    en: "LOUNGEWEAR",
    unit: "套",
    season: "all",
    blurb: "居家套装，面料（棉 / 真丝 / 羊绒）与做工决定舒适与档次。",
    drivers: ["棉 / 真丝 / 羊绒", "织法", "滚边与纽扣", "产地"],
    tip: "日常选双层纱布或针织棉，透气耐洗；真丝与羊绒更亲肤但需手洗。送礼可选带礼盒的套装。",
    offers: offers(
      [
        ["uniqlo", 149, 299, "棉质 / 摇粒绒家居套装"],
        ["semir", 99, 229, "纯棉家居套装"],
      ],
      [
        ["ck", 390, 790, "棉质 / 弹力家居套装"],
      ],
      []
    ),
  },
  {
    id: "pajamas",
    categoryId: "underwear",
    name: "睡衣",
    en: "PAJAMAS",
    unit: "套",
    season: "all",
    blurb: "睡衣看面料（纯棉 / 莫代尔 / 真丝）、透气性与做工，居家时间值得穿好一点。",
    drivers: ["纯棉 / 莫代尔 / 真丝", "织法与克重", "滚边与纽扣", "版型"],
    tip: "纯棉透气但易皱，莫代尔更顺滑，真丝亲肤但需手洗。选带口袋与滚边的开襟款，在家待客也不失礼。",
    offers: offers(
      [
        ["uniqlo", 129, 299, "棉质 / 莫代尔睡衣套装"],
      ],
      [
        ["ck", 390, 790, "弹力棉睡衣套装"],
      ],
      []
    ),
  },
  {
    id: "bathrobe",
    categoryId: "underwear",
    name: "浴袍",
    en: "BATHROBE",
    unit: "件",
    season: "all",
    blurb: "浴袍看面料（华夫格 / 毛巾布 / 真丝）与吸水性，酒店风与居家仪式感。",
    drivers: ["毛巾布 / 华夫格 / 真丝", "克重与吸水性", "腰带与口袋", "品牌"],
    tip: "日常选 350g 以上纯棉毛巾布或速干华夫格；真丝浴袍更适合拍照与轻居家，吸水性一般。",
    offers: offers(
      [
        ["uniqlo", 129, 299, "毛巾布浴袍"],
      ],
      [
        ["ck", 390, 790, "棉质浴袍"],
      ],
      []
    ),
  },
];

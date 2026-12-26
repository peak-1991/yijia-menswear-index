import type { CategoryId, CategoryMeta, Product, ProductDraft } from "../types";
import { ACCESSORIES } from "./accessories";
import { BOTTOMS } from "./bottoms";
import { FOOTWEAR } from "./footwear";
import { FORMAL } from "./formal";
import { OUTERWEAR } from "./outerwear";
import { SPORT } from "./sport";
import { TOPS } from "./tops";
import { UNDERWEAR } from "./underwear";
import { WATCHES } from "./watches";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "outerwear",
    name: "外套",
    en: "OUTERWEAR",
    blurb: "羽绒服、棉服、大衣、风衣、冲锋衣、皮衣与各类夹克",
  },
  {
    id: "tops",
    name: "上装",
    en: "TOPS",
    blurb: "T恤、衬衫、Polo、针织衫、羊绒衫、开衫、卫衣与马甲",
  },
  {
    id: "bottoms",
    name: "裤装",
    en: "BOTTOMS",
    blurb: "牛仔裤、休闲裤、西裤、工装裤、运动裤、短裤与功能裤",
  },
  {
    id: "footwear",
    name: "鞋履",
    en: "FOOTWEAR",
    blurb: "运动鞋、板鞋、帆布鞋、皮鞋、乐福鞋、各类靴子与凉拖",
  },
  {
    id: "accessories",
    name: "配饰",
    en: "ACCESSORIES",
    blurb: "皮带、包袋、钱包卡包、围巾帽子、袜子手套、墨镜与领饰",
  },
  {
    id: "underwear",
    name: "内衣家居",
    en: "UNDERWEAR",
    blurb: "内裤、保暖内衣、背心、家居服、睡衣与浴袍",
  },
  {
    id: "formal",
    name: "正装",
    en: "FORMAL",
    blurb: "西装套装、礼服、西装马甲、中山装与唐装",
  },
  {
    id: "watches",
    name: "腕表",
    en: "WATCHES",
    blurb: "通勤表、正装表、潜水表、计时码表、飞行员表与智能腕表",
  },
  {
    id: "sport",
    name: "运动户外",
    en: "SPORT & OUTDOOR",
    blurb: "速干T恤、跑步鞋、篮球鞋、抓绒、软壳、滑雪服与泳装",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, CategoryMeta>;

export const DEFAULT_ITEM_ID = "down-jacket";

const DRAFTS: ProductDraft[] = [
  ...OUTERWEAR,
  ...TOPS,
  ...BOTTOMS,
  ...FOOTWEAR,
  ...ACCESSORIES,
  ...UNDERWEAR,
  ...FORMAL,
  ...WATCHES,
  ...SPORT,
];

/** Illustrative image path derived from the product id (see /public/products). */
export const productImage = (id: string) => `/products/${id}.jpg`;

export const PRODUCTS: Product[] = DRAFTS.map((draft) => ({
  ...draft,
  image: productImage(draft.id),
}));

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product]),
);

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return PRODUCTS.filter((product) => product.categoryId === categoryId);
}

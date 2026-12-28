import type { CategoryId, CategoryMeta, Product, ProductDraft } from "../types";
import { BOTTOMS } from "./bottoms";
import { OUTERWEAR } from "./outerwear";
import { TOPS } from "./tops";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "outerwear",
    name: "外套",
    en: "OUTERWEAR",
    blurb: "羽绒服、棉服、大衣、风衣、冲锋衣、抓绒、软壳、滑雪服、皮衣与各类夹克",
  },
  {
    id: "tops",
    name: "上装",
    en: "TOPS",
    blurb: "T恤、衬衫、Polo、针织衫、羊绒衫、开衫、卫衣、速干T恤与马甲",
  },
  {
    id: "bottoms",
    name: "裤装",
    en: "BOTTOMS",
    blurb: "牛仔裤、休闲裤、西裤、工装裤、运动裤、泳裤、短裤与功能裤",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, CategoryMeta>;

export const DEFAULT_ITEM_ID = "down-jacket";

const DRAFTS: ProductDraft[] = [...OUTERWEAR, ...TOPS, ...BOTTOMS];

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

import { Layers, Ruler, Shirt, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/data/types";

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  outerwear: Shirt,
  tops: Layers,
  bottoms: Ruler,
};

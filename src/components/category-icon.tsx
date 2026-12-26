import {
  BedDouble,
  Briefcase,
  Dumbbell,
  Footprints,
  Glasses,
  Layers,
  Ruler,
  Shirt,
  Watch,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/data/types";

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  outerwear: Shirt,
  tops: Layers,
  bottoms: Ruler,
  footwear: Footprints,
  accessories: Glasses,
  underwear: BedDouble,
  formal: Briefcase,
  watches: Watch,
  sport: Dumbbell,
};

"use client";

import { MapPin } from "lucide-react";
import { CATEGORIES, getProductsByCategory } from "@/data/catalog";
import { CITIES } from "@/data/cities";
import type { CityId } from "@/data/types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type SelectVariant = "header" | "filter" | "dark";

const triggerStyles: Record<SelectVariant, string> = {
  header:
    "h-9 w-auto rounded-full border-ink/10 bg-card/85 px-3.5 text-[13px] font-semibold text-ink shadow-[0_1px_0_rgba(30,27,23,0.04)] hover:bg-card focus-visible:border-camel focus-visible:ring-camel/25",
  filter:
    "h-10 w-full rounded-xl border-ink/10 bg-background px-3 text-[13px] font-medium text-ink hover:bg-card focus-visible:border-camel focus-visible:ring-camel/25 sm:w-auto",
  dark: "h-11 w-full rounded-xl border-white/15 bg-white/[0.06] px-3 text-[13px] font-medium text-cream hover:bg-white/[0.1] focus-visible:border-camel-bright focus-visible:ring-camel-bright/25 [&_svg]:text-cream-muted",
};

interface CitySelectProps {
  value: CityId;
  onValueChange: (value: CityId) => void;
  variant?: SelectVariant;
  className?: string;
  id?: string;
}

export function CitySelect({
  value,
  onValueChange,
  variant = "header",
  className,
  id,
}: CitySelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => onValueChange(next as CityId)}
    >
      <SelectTrigger
        id={id}
        aria-label="选择城市"
        className={cn(triggerStyles[variant], className)}
      >
        <MapPin
          className={cn(
            "size-3.5 shrink-0",
            variant === "dark" ? "text-camel-bright" : "text-camel",
          )}
          aria-hidden="true"
        />
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="start" className="min-w-40">
        {CITIES.map((city) => (
          <SelectItem key={city.id} value={city.id}>
            {city.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

interface ItemSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  variant?: SelectVariant;
  className?: string;
  id?: string;
}

export function ItemSelect({
  value,
  onValueChange,
  variant = "filter",
  className,
  id,
}: ItemSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        id={id}
        aria-label="选择细分品类"
        className={cn(triggerStyles[variant], className)}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="start" className="max-h-80">
        {CATEGORIES.map((category) => (
          <SelectGroup key={category.id}>
            <SelectLabel>{category.name}</SelectLabel>
            {getProductsByCategory(category.id).map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

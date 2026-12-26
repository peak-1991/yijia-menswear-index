"use client";

import { useCallback, useMemo, useState } from "react";
import { CitySection } from "@/components/city-section";
import { Hero } from "@/components/hero";
import { PriceExplorer } from "@/components/price-explorer";
import { ProductGallery } from "@/components/product-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SourcesSection } from "@/components/sources-section";
import { DEFAULT_ITEM_ID, PRODUCT_MAP } from "@/data/catalog";
import { CITY_MAP, DEFAULT_CITY_ID } from "@/data/cities";
import type { CityId } from "@/data/types";
import {
  DEFAULT_SCENARIO,
  getItemPricing,
  type PriceScenario,
} from "@/lib/pricing";

export function PriceAtlas() {
  const [cityId, setCityId] = useState<CityId>(DEFAULT_CITY_ID);
  const [itemId, setItemId] = useState<string>(DEFAULT_ITEM_ID);
  const [scenario, setScenario] = useState<PriceScenario>(DEFAULT_SCENARIO);

  const city = CITY_MAP[cityId];
  const item = PRODUCT_MAP[itemId];
  const pricing = useMemo(
    () => getItemPricing(item, city, scenario),
    [item, city, scenario],
  );

  const handleGallerySelect = useCallback((nextItemId: string) => {
    setItemId(nextItemId);
    document
      .getElementById("explorer")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background">
      <SiteHeader city={city} onCityChange={setCityId} />
      <main>
        <Hero
          city={city}
          item={item}
          pricing={pricing}
          scenario={scenario}
          onCityChange={setCityId}
          onItemChange={setItemId}
        />
        <PriceExplorer
          city={city}
          item={item}
          pricing={pricing}
          scenario={scenario}
          onScenarioChange={setScenario}
          onCityChange={setCityId}
          onItemChange={setItemId}
        />
        <ProductGallery itemId={item.id} onSelect={handleGallerySelect} />
        <CitySection
          city={city}
          item={item}
          pricing={pricing}
          scenario={scenario}
          onCityChange={setCityId}
        />
        <SourcesSection scenario={scenario} />
      </main>
      <SiteFooter />
    </div>
  );
}

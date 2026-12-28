"use client";

import { useCallback, useMemo, useState } from "react";
import { Hero } from "@/components/hero";
import { LocalBrandsSection } from "@/components/local-brands-section";
import { PriceExplorer } from "@/components/price-explorer";
import { ProductGallery } from "@/components/product-gallery";
import { SearchSection } from "@/components/search-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SourcesSection } from "@/components/sources-section";
import { StoresSection } from "@/components/stores-section";
import { TiersSection } from "@/components/tiers-section";
import { VenuesSection } from "@/components/venues-section";
import { DEFAULT_ITEM_ID, PRODUCT_MAP } from "@/data/catalog";
import { CITY_MAP, DEFAULT_CITY_ID } from "@/data/cities";
import { getItemPricing } from "@/lib/pricing";

export function PriceAtlas() {
  const [itemId, setItemId] = useState<string>(DEFAULT_ITEM_ID);

  const city = CITY_MAP[DEFAULT_CITY_ID];
  const item = PRODUCT_MAP[itemId];
  const pricing = useMemo(() => getItemPricing(item, city), [item, city]);

  /** 品类搜索 / 图鉴点击后：选中该品类并滚动到查价模块。 */
  const handleProductSelect = useCallback((nextItemId: string) => {
    setItemId(nextItemId);
    window.requestAnimationFrame(() => {
      document
        .getElementById("explorer")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleCityChange = useCallback(() => {
    /* 站点仅适配东莞，保留原始组件接口 */
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero
          city={city}
          item={item}
          pricing={pricing}
          onCityChange={handleCityChange}
          onItemChange={setItemId}
        />
        <SearchSection onSelectProduct={handleProductSelect} />
        <PriceExplorer
          city={city}
          item={item}
          pricing={pricing}
          onCityChange={handleCityChange}
          onItemChange={setItemId}
        />
        <ProductGallery itemId={item.id} onSelect={handleProductSelect} />
        <LocalBrandsSection />
        <VenuesSection />
        <StoresSection />
        <TiersSection />
        <SourcesSection />
      </main>
      <SiteFooter />
    </div>
  );
}

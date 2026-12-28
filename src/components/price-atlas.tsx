"use client";

import { useCallback, useMemo, useState } from "react";
import { PriceExplorer } from "@/components/price-explorer";
import { SiteHeader } from "@/components/site-header";
import { DEFAULT_ITEM_ID, PRODUCT_MAP } from "@/data/catalog";
import { CITY_MAP, DEFAULT_CITY_ID } from "@/data/cities";
import { getItemPricing } from "@/lib/pricing";

export function PriceAtlas() {
  const [itemId, setItemId] = useState<string>(DEFAULT_ITEM_ID);

  const city = CITY_MAP[DEFAULT_CITY_ID];
  const item = PRODUCT_MAP[itemId];
  const pricing = useMemo(() => getItemPricing(item, city), [item, city]);

  const handleCityChange = useCallback(() => {
    /* 站点仅适配东莞，保留原始组件接口 */
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PriceExplorer
          city={city}
          item={item}
          pricing={pricing}
          onCityChange={handleCityChange}
          onItemChange={setItemId}
        />
      </main>
    </div>
  );
}

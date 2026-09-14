// File: frontend/app/products/page.tsx

import AppBackgroundMap from "@/components/AppBackgroundMap";
import AppBrandBar from "@/components/AppBrandBar";
import AppProducts from "@/components/AppProducts";
import ActiveProductPanel from "@/components/updated-ui/active-product/active-product-panel";
import ArcGisLegend from "@/components/updated-ui/products/arcgis-legend";
import { products } from "@/data/main";

export default function Dashboard() {
  const initialProductId = products[0]?.pdId;

  return (
    <main className="products-workspace relative h-dvh w-full overflow-hidden hide-scrollbar">
      <AppBackgroundMap />

      <div className="pointer-events-none absolute inset-0 z-10 p-[var(--products-edge)]">
        <div className="flex h-full min-h-0 justify-between gap-4">
          <aside className="hide-scrollbar pointer-events-auto flex max-h-full w-[var(--products-panel-width)] self-start flex-col gap-4 overflow-y-auto">
            <AppBrandBar
              src="/icons/app-logo.png"
              height={25}
              width={45}
              label="FloRA"
              rootDivStyle="flex min-h-16 w-full items-center justify-center gap-4 sm:gap-6"
              titleStyle="font-extralight text-2xl sm:text-3xl xl:text-4xl text-white"
            />
            <AppProducts
              products={products}
              initialProductId={initialProductId}
              height={20}
              width={30}
              rootDivStyle="flex w-full shrink-0 flex-col items-stretch gap-2 px-2 py-3"
              titleStyle="text-lg font-semibold text-left w-full px-4"
            />
            <ArcGisLegend />
          </aside>
          <aside className="pointer-events-auto h-full min-h-0 w-[var(--products-panel-width)]">
            <ActiveProductPanel
              products={products}
              initialProductId={initialProductId}
              rootDivStyle="flex h-full min-h-0 w-full flex-col justify-start items-start gap-2 py-4"
            />
          </aside>
        </div>
      </div>
    </main>
  );
}

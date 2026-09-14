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
    <main className="relative h-screen w-screen hide-scrollbar overflow-hidden">
      <AppBackgroundMap />

      <div className="pointer-events-none absolute left-8 top-8 z-[10]">
        <div className="pointer-events-auto flex flex-col gap-5">
          <AppBrandBar
            src="/icons/app-logo.png"
            height={25}
            width={45}
            label="FloRA"
            rootDivStyle="h-[65px] w-[300px] flex justify-center items-center gap-6"
            titleStyle="font-extralight text-[36px] text-white"
          />

          <AppProducts
            products={products}
            initialProductId={initialProductId}
            height={20}
            width={30}
            rootDivStyle="h-full w-full flex flex-col justify-center items-center gap-2 pt-2 pb-4"
            titleStyle="text-lg font-semibold text-left w-full px-4"
          />

          <ArcGisLegend />
        </div>
      </div>

      <div className="pointer-events-none absolute right-8 top-8 z-[10]">
        <div className="pointer-events-auto flex flex-col gap-5">
          <ActiveProductPanel
            products={products}
            initialProductId={initialProductId}
            rootDivStyle="h-[700px] w-[300px] flex flex-col justify-start items-start gap-2 py-4"
          />
        </div>
      </div>
    </main>
  );
}
import AppActiveProduct from "@/components/AppActiveProduct";
import AppBackgroundMap from "@/components/AppBackgroundMap";
import AppBrandBar from "@/components/AppBrandBar";
import AppProducts from "@/components/AppProducts";
import { products } from "@/data/main";

export default function Dashboard() {
  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <AppBackgroundMap></AppBackgroundMap>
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
            height={20}
            width={30}
            rootDivStyle="h-full w-full flex flex-col justify-center items-center gap-3 py-4"
            titleStyle="text-lg text-[#7B8783] font-semibold text-left w-full px-4"
          ></AppProducts>
        </div>
      </div>
      <div className="pointer-events-none absolute right-8 top-8 z-[10]">
        <div className="pointer-events-auto flex flex-col gap-5">
          <AppActiveProduct
            rootDivStyle="h-[700px] w-[300px] flex flex-col justify-start items-start gap-2 py-4"
            product={products[0]}
          ></AppActiveProduct>
        </div>
      </div>
    </main>
  );
}

import AppBackgroundMap from "@/components/AppBackgroundMap";
import AppBrandBar from "@/components/AppBrandBar";

export default function Dashboard() {
  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <AppBackgroundMap></AppBackgroundMap>
      <div className="pointer-events-none absolute left-8 top-8 z-[1000]">
        <div className="pointer-events-auto">
          <AppBrandBar
            src="/icons/app-logo.png"
            height={25}
            width={45}
            label="Flora"
            rootDivStyle="flex gap-6 justify-center items-center h-[65px] w-[280px] bg-[#0e1212d3] rounded-2xl border-[#596362] border-2"
            titleStyle="font-extralight text-[36px] text-white"
          />
        </div>
      </div>
    </main>
  );
}

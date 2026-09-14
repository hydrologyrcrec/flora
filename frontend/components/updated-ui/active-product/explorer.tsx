// File: frontend/components/updated-ui/active-product/explorer.tsx

import type { DisplaySource } from "@/types/main";
import ExplorerTree from "./explorer-tree";

export type MapExplorerProps = {
  mapList: DisplaySource[];
  mobileFlow?: boolean;
};

export default function Explorer({
  mapList,
  mobileFlow = false,
}: MapExplorerProps) {
  return (
    <section
      className={
        mobileFlow
          ? "flex w-full shrink-0 flex-col gap-2 px-4 pb-4"
          : "flex min-h-0 w-full flex-1 flex-col gap-2 px-4"
      }
    >
      <h5 className="shrink-0 text-sm font-bold text-[#7B8783]">
        {mapList.length > 0 ? "Explore" : "No Data/Maps Available"}
      </h5>

      <div
        className={
          mobileFlow
            ? "w-full overflow-visible pr-1"
            : "hide-scrollbar min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden pr-1"
        }
      >
        <ExplorerTree sources={mapList} />
      </div>
    </section>
  );
}

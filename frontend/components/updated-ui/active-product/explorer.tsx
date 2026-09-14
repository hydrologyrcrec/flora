import type { DisplaySource } from "@/types/main";
import ExplorerTree from "./explorer-tree";

export type MapExplorerProps = {
  mapList: DisplaySource[];
};

export default function Explorer({ mapList }: MapExplorerProps) {
  return (
    <section className="flex min-h-0 w-full flex-1 flex-col gap-2 px-4">
      <h5 className="shrink-0 text-sm font-bold text-[#7B8783]">
        {mapList.length > 0 ? "Explore" : "No Data/Maps Available"}
      </h5>

      <div className="hide-scrollbar min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden pr-1">
        <ExplorerTree sources={mapList} />
      </div>
    </section>
  );
}

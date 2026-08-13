"use client";

import { useState } from "react";
import type { DisplaySource } from "@/types/main";
import ExplorerTree from "./explorer-tree";

export type MapExplorerProps = {
  mapList: DisplaySource[];
};

export default function Explorer({ mapList }: MapExplorerProps) {
  const [selectedSources, setSelectedSources] = useState<
    Record<string, DisplaySource>
  >({});

  function handleSourceSelection(source: DisplaySource, checked: boolean) {
    setSelectedSources((currentSources) => {
      const updatedSources = { ...currentSources };

      if (checked) {
        updatedSources[source.dsId] = source;
      } else {
        delete updatedSources[source.dsId];
      }

      return updatedSources;
    });
  }

  return (
    <section className="flex min-h-0 w-full flex-1 flex-col px-4 gap-2">
      <h5 className="shrink-0 text-sm font-bold text-[#7B8783]">
        {mapList.length > 0 ? "Explore" : "No Data/Maps Available"}
      </h5>

      <div className="min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden pr-1">
        <ExplorerTree
          sources={mapList}
          selectedSourceIds={new Set(Object.keys(selectedSources))}
          onSourceSelection={handleSourceSelection}
        />
      </div>
    </section>
  );
}

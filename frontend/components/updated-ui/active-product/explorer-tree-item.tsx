"use client";

import { useId, useState } from "react";
import type { DisplaySource } from "@/types/main";
import { useMapSourceStore } from "@/stores/map-source-store";
import ExplorerTreeCheckbox from "./explorer-tree-checkbox";
import ExplorerTreeLink from "./explorer-tree-link";

export type ExplorerTreeItemProps = {
  source: DisplaySource;
  level: number;
};

export default function ExplorerTreeItem({
  source,
  level,
}: ExplorerTreeItemProps) {
  const childrenId = useId();
  const [isExpanded, setIsExpanded] = useState(false);

  const isSelected = useMapSourceStore((state) =>
    Boolean(state.selectedSources[source.dsId]),
  );

  const setSourceSelected = useMapSourceStore(
    (state) => state.setSourceSelected,
  );

  const children: DisplaySource[] =
    source.dsType === "list" ? (source.subList ?? []) : [];

  const hasChildren = source.dsType === "list" && children.length > 0;

  function toggleExpanded() {
    setIsExpanded((currentValue) => !currentValue);
  }

  if (source.dsType === "excel") {
    return (
      <li role="treeitem" aria-level={level + 1} aria-selected={false}>
        <ExplorerTreeLink source={source} level={level} />
      </li>
    );
  }

  if (source.dsType === "raster" || source.dsType === "geojson" || source.dsType === "weblayer") {
    return (
      <li role="treeitem" aria-level={level + 1} aria-selected={isSelected}>
        <ExplorerTreeCheckbox
          source={source}
          checked={isSelected}
          level={level}
          onCheckedChange={setSourceSelected}
        />
      </li>
    );
  }

  if (!hasChildren) {
    return (
      <li role="treeitem" aria-level={level + 1} aria-selected={false}>
        <div
          className={`relative flex min-h-6 items-center gap-3 ${
            level > 0 ? "pl-7" : ""
          }`}
        >
          {level > 0 && (
            <span
              className="pointer-events-none absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-[#596362]"
              aria-hidden="true"
            />
          )}

          <span className="text-sm text-[#7B8783]">{source.dsLabel}</span>
        </div>
      </li>
    );
  }

  return (
    <li
      className="relative w-full"
      role="treeitem"
      aria-level={level + 1}
      aria-selected={false}
      aria-expanded={isExpanded}
    >
      <div
        className={`relative flex min-h-6 items-center justify-center gap-3 ${
          level > 0 ? "pl-7" : ""
        }`}
      >
        {level > 0 && (
          <span
            className="pointer-events-none absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-[#596362]"
            aria-hidden="true"
          />
        )}

        <button
          type="button"
          className="flex shrink-0 items-center justify-center rounded text-xl font-semibold leading-none text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label={
            isExpanded
              ? `Collapse ${source.dsLabel}`
              : `Expand ${source.dsLabel}`
          }
          aria-controls={childrenId}
          aria-expanded={isExpanded}
          onClick={toggleExpanded}
        >
          <span aria-hidden="true" className="font-normal text-[#7B8783]">
            {isExpanded ? "−" : "+"}
          </span>
        </button>

        <button
          type="button"
          className="min-w-0 flex-1 break-words text-left text-sm font-normal text-white transition-colors hover:text-blue-500 focus-visible:outline-none focus-visible:text-[#83E5B5]"
          onClick={toggleExpanded}
        >
          {source.dsLabel}
        </button>
      </div>

      {isExpanded && (
        <div
          id={childrenId}
          className={`relative ${level > 0 ? "ml-8" : "ml-2"}`}
        >
          <span
            className="pointer-events-none absolute bottom-3.5 left-0 top-0 w-px bg-[#596362]"
            aria-hidden="true"
          />

          <ul
            className="m-0 flex w-full list-none flex-col gap-1 p-0"
            role="group"
          >
            {children.map((child) => (
              <ExplorerTreeItem
                key={child.dsId}
                source={child}
                level={level + 1}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

import type { DisplaySource } from "@/types/main";
import ExplorerTreeItem from "./explorer-tree-item";

export type ExplorerTreeProps = {
  sources: DisplaySource[];
  selectedSourceIds: Set<string>;
  onSourceSelection: (source: DisplaySource, checked: boolean) => void;
  level?: number;
};

export default function ExplorerTree({
  sources,
  selectedSourceIds,
  onSourceSelection,
  level = 0,
}: ExplorerTreeProps) {
  return (
    <ul
      className="m-0 flex w-full list-none flex-col gap-2 p-0"
      role={level === 0 ? "tree" : "group"}
    >
      {sources.map((source) => (
        <ExplorerTreeItem
          key={source.dsId}
          source={source}
          level={level}
          selectedSourceIds={selectedSourceIds}
          onSourceSelection={onSourceSelection}
        />
      ))}
    </ul>
  );
}

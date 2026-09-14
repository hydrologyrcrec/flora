import type { DisplaySource } from "@/types/main";
import ExplorerTreeItem from "./explorer-tree-item";

export type ExplorerTreeProps = {
  sources: DisplaySource[];
  level?: number;
};

export default function ExplorerTree({
  sources,
  level = 0,
}: ExplorerTreeProps) {
  return (
    <ul
      className="m-0 flex w-full list-none flex-col gap-2 p-0"
      role={level === 0 ? "tree" : "group"}
    >
      {sources.map((source) => (
        <ExplorerTreeItem key={source.dsId} source={source} level={level} />
      ))}
    </ul>
  );
}

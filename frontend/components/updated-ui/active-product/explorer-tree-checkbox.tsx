import type { ChangeEvent } from "react";
import type { DisplaySource } from "@/types/main";

export type ExplorerTreeCheckboxProps = {
  source: DisplaySource;
  checked: boolean;
  level: number;
  onCheckedChange: (source: DisplaySource, checked: boolean) => void;
};

export default function ExplorerTreeCheckbox({
  source,
  checked,
  level,
  onCheckedChange,
}: ExplorerTreeCheckboxProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onCheckedChange(source, event.target.checked);
  }

  return (
    <label
      className={`group relative flex min-h-6 cursor-pointer items-center gap-3 py-1 ${level > 0 ? "pl-8" : ""}`}
    >
      {level > 0 && (
        <span
          className="pointer-events-none absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-[#596362]"
          aria-hidden="true"
        />
      )}

      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="h-4.5 w-4.5 shrink-0 cursor-pointer accent-blue-500"
      />

      <span className="min-w-0 break-words text-sm text-[#B8C1BE] transition-colors group-hover:text-blue-500">
        {source.dsLabel}
      </span>
    </label>
  );
}

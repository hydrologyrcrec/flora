import type { DisplaySource } from "@/types/main";
import ExternalLinkSvg from "./external-link-svg";

type ExcelDisplaySource = Extract<DisplaySource, { dsType: "excel" }>;

export type ExplorerTreeLinkProps = {
  source: ExcelDisplaySource;
  level: number;
};

export default function ExplorerTreeLink({
  source,
  level,
}: ExplorerTreeLinkProps) {
  const hasUrl = Boolean(source.dsUrl);

  return (
    <div
      className={`relative flex min-h-6 items-center gap-3 py-1 ${level > 0 ? "pl-8" : ""}`}
    >
      {level > 0 && (
        <span
          className="pointer-events-none absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 bg-[#596362]"
          aria-hidden="true"
        />
      )}

      {hasUrl ? (
        <a
          href={source.dsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`Open ${source.dsLabel} spreadsheet in a new tab`}
        >
          <ExternalLinkSvg />

          <span className="min-w-0 break-words text-sm text-[#B8C1BE] transition-colors group-hover:text-blue-500 group-focus-visible:text-blue-500">
            {source.dsLabel}
          </span>
        </a>
      ) : (
        <div
          className="flex min-w-0 cursor-not-allowed items-center gap-3 opacity-50"
          title="Spreadsheet link unavailable"
        >
          <ExternalLinkSvg />

          <span className="min-w-0 break-words text-sm text-[#B8C1BE]">
            {source.dsLabel}
          </span>
        </div>
      )}
    </div>
  );
}

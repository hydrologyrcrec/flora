"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import type { LayerEstimateState } from "@/hooks/use-layer-estimates";
import { calculatePolygonAreaSquareKilometers } from "@/lib/polygon-area";
import type { PolygonCoordinate } from "@/stores/map-polygon-store";
import type { MapDisplaySource } from "@/types/main";

type Props = {
  source: MapDisplaySource | undefined;
  estimate: LayerEstimateState | undefined;
  polygon: PolygonCoordinate[] | null;
  onClose: () => void;
};

function area(value: number) {
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 2 })} km²`;
}

export default function SelectionReport({
  source,
  estimate,
  polygon,
  onClose,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!source) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [source, onClose]);
  if (!source) return null;
  const selectedArea = polygon
    ? calculatePolygonAreaSquareKilometers(polygon)
    : null;
  const coverage =
    estimate?.status === "ready" ? estimate.value.areaSquareKilometers : 0;

  return createPortal(
    <div
      className="fixed inset-0 z-[4500] flex items-center justify-center bg-black/50 p-4"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="selection-report-title"
        className="flex max-h-[min(82dvh,48rem)] w-full max-w-xl flex-col rounded-2xl border-2 border-[#596362] bg-[#0e1212f2] p-5 text-white shadow-xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="selection-report-title" className="text-2xl font-semibold">
            {polygon ? "Selection report" : "Layer report"}
          </h2>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close report"
            onClick={onClose}
            className="shrink-0 text-[#B8C1BE] hover:text-white"
          >
            <X className="size-6" />
          </button>
        </div>
        {selectedArea !== null && (
          <div className="mt-5">
            <strong className="text-2xl">{area(selectedArea)}</strong>
            <p className="text-sm text-[#B8C1BE]">Total selected area</p>
          </div>
        )}
        <div className="hide-scrollbar mt-5 min-h-0 overflow-y-auto border-t border-[#596362] pt-4">
          <h3 className="text-lg font-semibold">{source.dsLabel}</h3>
          {(!estimate || estimate.status === "loading") && (
            <p role="status" className="mt-3 text-sm text-[#B8C1BE]">
              Calculating areas from the ArcGIS tiles…
            </p>
          )}
          {estimate?.status === "error" && (
            <p role="status" className="mt-3 text-sm text-red-300">
              Analysis unavailable: {estimate.message}
            </p>
          )}
          {estimate?.status === "ready" && (
            <>
              <p className="mt-1 text-sm text-[#B8C1BE]">
                {polygon
                  ? "Layer coverage within selection"
                  : "Layer coverage across published extent"}
                : {area(coverage)}
              </p>
              {source.dsCategroical && (
                <p className="mt-1 text-xs text-[#B8C1BE]">
                  Published classes matched{" "}
                  {coverage
                    ? (
                        (estimate.value.classifiedAreaSquareKilometers /
                          coverage) *
                        100
                      ).toFixed(1)
                    : "0.0"}
                  % of rendered coverage.
                </p>
              )}
              {source.dsCategroical && (
                <div className="mt-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-[#596362] pb-2 text-xs text-[#B8C1BE]">
                    <span>Class</span>
                    <span>km²</span>
                    <span>% of coverage</span>
                  </div>
                  {estimate.value.classes.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-b border-[#303938] py-2 text-sm"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className="size-3 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </span>
                      <span className="whitespace-nowrap text-right">
                        {item.areaSquareKilometers.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                      <span className="min-w-12 text-right">
                        {coverage
                          ? (
                              (item.areaSquareKilometers / coverage) *
                              100
                            ).toFixed(1)
                          : "0.0"}
                        %
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-3 text-xs text-[#7B8783]">
                Estimated from rendered tiles at level {estimate.value.zoom};
                transparent and unmatched pixels are excluded.
              </p>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 self-end rounded-lg border border-[#B8C1BE] px-4 py-2 text-sm font-semibold hover:bg-white/10"
        >
          Back to map
        </button>
      </section>
    </div>,
    document.body,
  );
}

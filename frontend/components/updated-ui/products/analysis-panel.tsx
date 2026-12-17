"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftRight, Download, Maximize2, Minimize2 } from "lucide-react";

import {
  estimateOverlap,
  type OverlapEstimate,
} from "@/lib/arcgis-layer-estimates";
import type { LayerEstimateState } from "@/hooks/use-layer-estimates";
import type { PolygonCoordinate } from "@/stores/map-polygon-store";
import type { MapDisplaySource } from "@/types/main";

import FeatureContainer from "../feature-container";
import FeatureTitle from "./feature-title";
import { ArcGisLayerLegend } from "./arcgis-legend";

type Props = {
  layers: MapDisplaySource[];
  estimates: Record<string, LayerEstimateState>;
  polygon: PolygonCoordinate[] | null;
  dockFill?: boolean;
  mobileInline?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
};

type ClassFilter = { source: MapDisplaySource; label: string };

function area(value: number): string {
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 2 })} km²`;
}

export default function AnalysisPanel({
  layers,
  estimates,
  polygon,
  dockFill = false,
  mobileInline = false,
  onExpandedChange,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const categorical = useMemo(
    () => layers.filter((source) => source.dsCategroical),
    [layers],
  );
  const [rowChoice, setRowChoice] = useState("");
  const [columnChoice, setColumnChoice] = useState("");
  const [filterClassesByLayer, setFilterClassesByLayer] = useState<
    Record<string, string>
  >({});
  const [appliedFilters, setAppliedFilters] = useState<ClassFilter[]>([]);
  const latestCategoricalId = categorical[0]?.dsId;
  const secondCategoricalId = categorical[1]?.dsId;
  useEffect(() => {
    setRowChoice(latestCategoricalId ?? "");
    setColumnChoice(secondCategoricalId ?? "");
    setFilterClassesByLayer({});
    setAppliedFilters([]);
    // A new categorical layer becomes the default matrix row.
  }, [latestCategoricalId, secondCategoricalId]);
  const row =
    categorical.find((source) => source.dsId === rowChoice) ?? categorical[0];
  const column =
    categorical.find(
      (source) => source.dsId === columnChoice && source.dsId !== row?.dsId,
    ) ?? categorical.find((source) => source.dsId !== row?.dsId);
  const filters = useMemo(
    () =>
      categorical.filter(
        (source) => source.dsId !== row?.dsId && source.dsId !== column?.dsId,
      ),
    [categorical, row?.dsId, column?.dsId],
  );
  const activeFilters = useMemo(
    () =>
      filters.flatMap((source) => {
        const label = filterClassesByLayer[source.dsId];
        const state = estimates[source.dsId];
        return label &&
          state?.status === "ready" &&
          state.value.classes.some((item) => item.label === label)
          ? [{ source, label }]
          : [];
      }),
    [filters, filterClassesByLayer, estimates],
  );
  useEffect(() => {
    setAppliedFilters((current) => {
      const valid = current.filter(({ source, label }) => {
        const state = estimates[source.dsId];
        return (
          filters.some((item) => item.dsId === source.dsId) &&
          state?.status === "ready" &&
          state.value.classes.some((item) => item.label === label)
        );
      });
      return valid.length === current.length ? current : valid;
    });
  }, [filters, estimates]);
  const [overlap, setOverlap] = useState<
    | { status: "loading" }
    | { status: "error"; message: string }
    | { status: "ready"; value: OverlapEstimate }
  >({ status: "loading" });
  const polygonKey = polygon ? JSON.stringify(polygon) : "whole-layer";

  useEffect(() => {
    if (!row || !column) return;
    const controller = new AbortController();
    setOverlap({ status: "loading" });
    void estimateOverlap(
      row,
      column,
      appliedFilters,
      polygon,
      controller.signal,
    )
      .then((value) => {
        if (!controller.signal.aborted) setOverlap({ status: "ready", value });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setOverlap({
            status: "error",
            message:
              error instanceof Error ? error.message : "Overlap unavailable.",
          });
      });
    return () => controller.abort();
  }, [row, column, appliedFilters, polygon, polygonKey]);

  if (layers.length === 0) return null;

  function downloadReport() {
    const rows: (string | number)[][] = [
      ["FloRA analysis report"],
      ["Area unit", "km²"],
      [],
      ["Layer", "Class", "Class area (km²)", "Layer coverage (km²)"],
    ];

    for (const source of layers) {
      const state = estimates[source.dsId];

      if (state?.status === "ready") {
        if (state.value.classes.length) {
          for (const item of state.value.classes) {
            rows.push([
              source.dsLabel,
              item.label,
              item.areaSquareKilometers,
              state.value.areaSquareKilometers,
            ]);
          }
        } else {
          rows.push([source.dsLabel, "", "", state.value.areaSquareKilometers]);
        }
      } else {
        rows.push([
          source.dsLabel,
          state?.status === "error" ? state.message : "Calculating",
          "",
          "",
        ]);
      }
    }

    if (row && column) {
      rows.push(
        [],
        ["Class overlap"],
        ["Row layer", row.dsLabel],
        ["Column layer", column.dsLabel],
        [
          "Class filters",
          appliedFilters
            .map(({ source, label }) => `${source.dsLabel}: ${label}`)
            .join("; ") || "None",
        ],
      );

      if (overlap.status === "ready") {
        rows.push(
          [
            "Shared classified area (km²)",
            overlap.value.comparedAreaSquareKilometers,
          ],
          [
            "Rendered shared area (km²)",
            overlap.value.renderedSharedAreaSquareKilometers,
          ],
          [],
          [
            "Row class",
            "Column class",
            "Overlap area (km²)",
            "% of row across displayed columns",
          ],
        );

        overlap.value.rowLabels.forEach((rowLabel, rowIndex) => {
          const total = overlap.value.cells[rowIndex].reduce(
            (sum, value) => sum + value,
            0,
          );

          overlap.value.columnLabels.forEach((columnLabel, columnIndex) => {
            const value = overlap.value.cells[rowIndex][columnIndex];
            rows.push([
              rowLabel,
              columnLabel,
              value,
              total ? ((value / total) * 100).toFixed(1) : "0.0",
            ]);
          });
        });
      } else {
        rows.push([
          "Overlap status",
          overlap.status === "error" ? overlap.message : "Calculating",
        ]);
      }
    }

    const csv = rows
      .map((cells) =>
        cells
          .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\r\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "flora-analysis-report.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const body = (
    <>
      {categorical.length >= 2 && row && column && (
        <section
          className="space-y-3 border-b border-[#303938] pb-4"
          aria-label="Class overlap matrix"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">Class overlap</h3>
            <button
              type="button"
              aria-label="Swap matrix rows and columns"
              onClick={() => {
                setRowChoice(column.dsId);
                setColumnChoice(row.dsId);
                setAppliedFilters([]);
              }}
              className="rounded-lg border border-[#596362] p-2 text-white hover:bg-white/10"
            >
              <ArrowLeftRight className="size-4" />
            </button>
          </div>
          <div
            className={
              expanded ? "grid grid-cols-2 gap-2" : "grid grid-cols-1 gap-2"
            }
          >
            <label className="flex min-w-0 flex-col gap-1 text-xs text-[#B8C1BE]">
              Rows
              <select
                aria-label="Matrix row layer"
                value={row.dsId}
                onChange={(event) => {
                  setRowChoice(event.target.value);
                  setColumnChoice("");
                  setAppliedFilters([]);
                }}
                className="w-full min-w-0 truncate rounded-lg border border-[#596362] bg-[#0e1212] p-1.5 text-white"
              >
                {categorical
                  .filter((source) => source.dsId !== column.dsId)
                  .map((source) => (
                    <option key={source.dsId} value={source.dsId}>
                      {source.dsLabel}
                    </option>
                  ))}
              </select>
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-xs text-[#B8C1BE]">
              Columns
              <select
                aria-label="Matrix column layer"
                value={column.dsId}
                onChange={(event) => {
                  setColumnChoice(event.target.value);
                  setAppliedFilters([]);
                }}
                className="w-full min-w-0 truncate rounded-lg border border-[#596362] bg-[#0e1212] p-1.5 text-white"
              >
                {categorical
                  .filter((source) => source.dsId !== row.dsId)
                  .map((source) => (
                    <option key={source.dsId} value={source.dsId}>
                      {source.dsLabel}
                    </option>
                  ))}
              </select>
            </label>
          </div>
          {filters.length > 0 && (
            <details
              key={expanded ? "expanded" : "compact"}
              open={expanded ? true : undefined}
              className="text-xs text-[#B8C1BE]"
            >
              <summary className="cursor-pointer text-white">
                Additional layer classes
              </summary>
              <div
                className={
                  expanded
                    ? "mt-2 grid grid-cols-2 gap-2"
                    : "mt-2 grid grid-cols-1 gap-2"
                }
              >
                {filters.map((source) => {
                  const state = estimates[source.dsId];
                  const classes =
                    state?.status === "ready" ? state.value.classes : [];
                  return (
                    <label
                      key={source.dsId}
                      className="flex min-w-0 flex-col gap-1"
                    >
                      {source.dsLabel}
                      <select
                        aria-label={`Class in ${source.dsLabel}`}
                        disabled={!classes.length}
                        value={filterClassesByLayer[source.dsId] ?? ""}
                        onChange={(event) =>
                          setFilterClassesByLayer((current) => ({
                            ...current,
                            [source.dsId]: event.target.value,
                          }))
                        }
                        className="w-full min-w-0 truncate rounded-lg border border-[#596362] bg-[#0e1212] p-1.5 text-white"
                      >
                        <option value="">Any class</option>
                        {classes.map((item) => (
                          <option key={item.label} value={item.label}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setAppliedFilters(activeFilters)}
                className="mt-2 rounded-lg border border-[#596362] px-3 py-1.5 text-white hover:bg-white/10"
              >
                Update matrix
              </button>
            </details>
          )}
          {overlap.status === "loading" && (
            <p role="status" className="text-xs text-[#B8C1BE]">
              Calculating overlap…
            </p>
          )}
          {overlap.status === "error" && (
            <p role="status" className="text-xs text-red-300">
              {overlap.message}
            </p>
          )}
          {overlap.status === "ready" && (
            <>
              <p className="text-xs text-[#B8C1BE]">
                Shared classified area:{" "}
                {area(overlap.value.comparedAreaSquareKilometers)} of{" "}
                {area(overlap.value.renderedSharedAreaSquareKilometers)}{" "}
                rendered
              </p>
              <div className="max-w-full overflow-x-auto pb-2">
                <table className="min-w-max border-collapse text-xs text-white">
                  <caption className="sr-only">
                    Estimated overlap area and percent of each compared row
                    class
                  </caption>
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="sticky left-0 z-10 bg-[#0e1212] p-2 text-left"
                      >
                        {row.dsLabel} / {column.dsLabel}
                      </th>
                      {overlap.value.columnLabels.map((label) => (
                        <th
                          key={label}
                          scope="col"
                          className="max-w-32 p-2 text-left font-medium"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {overlap.value.rowLabels.map((label, rowIndex) => {
                      const rowTotal = overlap.value.cells[rowIndex].reduce(
                        (sum, value) => sum + value,
                        0,
                      );
                      return (
                        <tr key={label}>
                          <th
                            scope="row"
                            className="sticky left-0 z-10 max-w-36 border-t border-[#303938] bg-[#0e1212] p-2 text-left font-medium"
                          >
                            {label}
                          </th>
                          {overlap.value.cells[rowIndex].map(
                            (value, columnIndex) => {
                              const percent = rowTotal
                                ? (value / rowTotal) * 100
                                : 0;
                              return (
                                <td
                                  key={overlap.value.columnLabels[columnIndex]}
                                  className="border-t border-[#303938] p-2 text-right"
                                  style={{
                                    backgroundColor: `rgba(59,130,246,${(percent / 100) * 0.7})`,
                                  }}
                                >
                                  <span className="block whitespace-nowrap">
                                    {area(value)}
                                  </span>
                                  <span className="text-[#B8C1BE]">
                                    {percent.toFixed(1)}%
                                  </span>
                                </td>
                              );
                            },
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}
      <div className="flex flex-col gap-4">
        {layers.map((source) => {
          const state = estimates[source.dsId];
          return (
            <section
              key={source.dsId}
              className="space-y-2"
              aria-label={`${source.dsLabel} analysis`}
            >
              {source.dsCategroical && state?.status !== "error" ? (
                <h3 className="break-words text-sm font-semibold text-white">
                  {source.dsLabel}
                </h3>
              ) : (
                <ArcGisLayerLegend source={source} />
              )}
              {(!state || state.status === "loading") && (
                <p role="status" className="text-xs text-[#B8C1BE]">
                  Calculating area…
                </p>
              )}
              {state?.status === "error" && (
                <p className="text-xs text-red-300">
                  Area unavailable: {state.message}
                </p>
              )}
              {state?.status === "ready" && (
                <>
                  <p className="text-xs text-[#B8C1BE]">
                    Layer coverage: {area(state.value.areaSquareKilometers)}
                  </p>
                  {source.dsCategroical && (
                    <div className="flex flex-wrap gap-2">
                      {state.value.classes.map((item) => (
                        <div
                          key={item.label}
                          className="min-w-32 flex-1 border-l-2 border-[#303938] px-2 py-1 text-xs text-white"
                        >
                          <span className="flex items-start gap-2">
                            <span
                              className="mt-1 size-3 shrink-0 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            {item.label}
                          </span>
                          <strong className="mt-1 block pl-5">
                            {area(item.areaSquareKilometers)}
                          </strong>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          );
        })}
      </div>
    </>
  );

  const expandedView = (
    <FeatureContainer
      rootDivDefaultStyle={false}
      className="flex h-full min-h-0 w-full flex-col rounded-2xl border-2 border-[#596362] bg-black py-4 shadow-2xl"
    >
      <div className="flex shrink-0 items-center justify-between pr-4">
        <FeatureTitle name="Analysis" />
        <div className="flex items-center gap-2">
          {layers.length > 1 && (
            <button
              type="button"
              aria-label="Download analysis report"
              title="Download analysis report"
              onClick={downloadReport}
              className="rounded-lg p-1 text-[#B8C1BE] hover:bg-white/10 hover:text-white"
            >
              <Download className="size-5" />
            </button>
          )}
          <button
            type="button"
            aria-label="Close expanded analysis"
            onClick={() => {
              setExpanded(false);
              onExpandedChange?.(false);
            }}
            className="text-[#B8C1BE] hover:text-white"
          >
            <Minimize2 className="size-5" />
          </button>
        </div>
      </div>
      <hr className="mx-4 my-3 shrink-0 border-0 border-t border-[#303938]" />
      <div className="hide-scrollbar min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4">
        {body}
      </div>
    </FeatureContainer>
  );

  return (
    <>
      {(!expanded || !mobileInline) && (
        <FeatureContainer
          className={
            dockFill
              ? "flex h-full min-h-0 w-full flex-col py-4"
              : "flex max-h-[calc(72dvh-8rem)] w-full shrink-0 flex-col py-4 md:max-h-80"
          }
        >
          <div className="flex items-center justify-between pr-4">
            <FeatureTitle name="Analysis" />
            <div className="flex items-center gap-2">
              {layers.length > 1 && (
                <button
                  type="button"
                  aria-label="Download analysis report"
                  title="Download analysis report"
                  onClick={downloadReport}
                  className="rounded-lg p-1 text-[#B8C1BE] hover:bg-white/10 hover:text-white"
                >
                  <Download className="size-4" />
                </button>
              )}
              <button
                type="button"
                aria-label="Expand analysis"
                onClick={() => {
                  setExpanded(true);
                  onExpandedChange?.(true);
                }}
                className="text-[#B8C1BE] hover:text-white"
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
          </div>
          <hr className="mx-4 my-3 shrink-0 border-0 border-t border-[#303938]" />
          <div className="hide-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4">
            {body}
          </div>
        </FeatureContainer>
      )}
      {expanded &&
        (mobileInline
          ? expandedView
          : createPortal(
              <div className="fixed inset-4 z-[5000] min-[1356px]:inset-6 min-[1536px]:inset-8">
                {expandedView}
              </div>,
              document.body,
            ))}
    </>
  );
}

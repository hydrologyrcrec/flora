"use client";

import { useEffect, useMemo, useState } from "react";

import { useMapPolygonStore } from "@/stores/map-polygon-store";
import { useMapSourceStore } from "@/stores/map-source-store";
import type {
  DisplaySource,
  MapDisplaySource,
  Product,
} from "@/types/main";

import { analyzeArcGisWebLayer } from "@/lib/arcgis-web-layer-analysis";
import { calculatePolygonAreaSquareKilometers } from "@/lib/polygon-area";

export type DynamicMetadataItem = {
  id: string;
  label: string;
  value: string;
};

function getNestedSources(
  sources: DisplaySource[],
): DisplaySource[] {
  return sources.flatMap((source) => [
    source,
    ...(source.subList
      ? getNestedSources(source.subList)
      : []),
  ]);
}

function isWebLayerSource(
  source: DisplaySource,
): source is MapDisplaySource {
  return source.dsType === "weblayer";
}

function formatArea(
  areaSquareKilometers: number,
): string {
  return `${areaSquareKilometers.toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  )} km²`;
}

function formatAverage(value: number): string {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}

export function useDynamicMapMetadata(
  product: Product,
): DynamicMetadataItem[] {
  const coordinates = useMapPolygonStore(
    (state) => state.coordinates,
  );
  const isComplete = useMapPolygonStore(
    (state) => state.isComplete,
  );
  const selectedSources = useMapSourceStore(
    (state) => state.selectedSources,
  );

  const [layerMetadata, setLayerMetadata] =
    useState<DynamicMetadataItem[]>([]);

  const totalSelectedArea = useMemo(
    () =>
      isComplete && coordinates.length >= 3
        ? calculatePolygonAreaSquareKilometers(
            coordinates,
          )
        : null,
    [coordinates, isComplete],
  );

  const activeWebLayer = useMemo(() => {
    const productSourceIds = new Set(
      getNestedSources(
        product.pdDisplaySources,
      ).map((source) => source.dsId),
    );

    return Object.values(selectedSources)
      .filter(isWebLayerSource)
      .reverse()
      .find((source) =>
        productSourceIds.has(source.dsId),
      );
  }, [
    product.pdDisplaySources,
    selectedSources,
  ]);

  useEffect(() => {
    if (
      !isComplete ||
      coordinates.length < 3 ||
      !activeWebLayer
    ) {
      setLayerMetadata([]);
      return;
    }

    const abortController = new AbortController();

    setLayerMetadata([
      // {
      //   id: "dynamic-average-value",
      //   label: "Average Value",
      //   value: "Calculating…",
      // },
    ]);

    void analyzeArcGisWebLayer(
      activeWebLayer,
      coordinates,
      product.pdLegendCategories,
      abortController.signal,
    )
      .then((analysis) => {
        const nextMetadata: DynamicMetadataItem[] = [
          // {
          //   id: "dynamic-average-value",
          //   label: "Average Value",
          //   value:
          //     analysis.averageValue === null
          //       ? "N/A"
          //       : formatAverage(
          //           analysis.averageValue,
          //         ),
          // },
          ...analysis.categoryAreas.map(
            (category, index) => ({
              id: `dynamic-category-area-${index}`,
              label: `Area — ${category.label}`,
              value: formatArea(
                category.areaSquareKilometers,
              ),
            }),
          ),
        ];

        setLayerMetadata(nextMetadata);
      })
      .catch((error: unknown) => {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error(
          "Unable to calculate dynamic web-layer metadata",
          error,
        );

        setLayerMetadata([
          {
            id: "dynamic-average-value",
            label: "Average Value",
            value: "Unavailable",
          },
        ]);
      });

    return () => {
      abortController.abort();
    };
  }, [
    activeWebLayer,
    coordinates,
    isComplete,
    product.pdLegendCategories,
  ]);

  if (totalSelectedArea === null) {
    return [];
  }

  return [
    {
      id: "dynamic-total-selected-area",
      label: "Total Selected Area",
      value: formatArea(totalSelectedArea),
    },
    ...layerMetadata,
  ];
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  estimateLayer,
  type LayerEstimate,
} from "@/lib/arcgis-layer-estimates";
import { useMapPolygonStore } from "@/stores/map-polygon-store";
import { useMapSourceStore } from "@/stores/map-source-store";
import type { DisplaySource, MapDisplaySource } from "@/types/main";

export type LayerEstimateState =
  | { status: "loading" }
  | { status: "ready"; value: LayerEstimate }
  | { status: "error"; message: string };

function isWebLayer(source: DisplaySource): source is MapDisplaySource {
  return source.dsType === "weblayer";
}

export function useLayerEstimates() {
  const selectedSources = useMapSourceStore((state) => state.selectedSources);
  const coordinates = useMapPolygonStore((state) => state.coordinates);
  const isComplete = useMapPolygonStore((state) => state.isComplete);
  const layers = useMemo(
    () => Object.values(selectedSources).filter(isWebLayer).reverse(),
    [selectedSources],
  );
  const polygon = useMemo(
    () => (isComplete && coordinates.length >= 3 ? coordinates : null),
    [coordinates, isComplete],
  );
  const [estimates, setEstimates] = useState<
    Record<string, LayerEstimateState>
  >({});
  const cache = useRef(new Map<string, LayerEstimateState>());
  const polygonKey = polygon ? JSON.stringify(polygon) : "whole-layer";

  useEffect(() => {
    const controller = new AbortController();
    const next: Record<string, LayerEstimateState> = {};
    for (const layer of layers) {
      const key = `${layer.dsId}:${layer.dsUrl}:${layer.fileName}:${layer.dsCategroical}:${polygonKey}`;
      next[layer.dsId] = cache.current.get(key) ?? { status: "loading" };
      if (next[layer.dsId].status !== "loading") continue;
      void estimateLayer(layer, polygon, controller.signal)
        .then((value) => {
          if (controller.signal.aborted) return;
          const result: LayerEstimateState = { status: "ready", value };
          cache.current.set(key, result);
          setEstimates((current) => ({ ...current, [layer.dsId]: result }));
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          const result: LayerEstimateState = {
            status: "error",
            message:
              error instanceof Error ? error.message : "Analysis unavailable.",
          };
          cache.current.set(key, result);
          setEstimates((current) => ({ ...current, [layer.dsId]: result }));
        });
    }
    setEstimates(next);
    return () => controller.abort();
  }, [layers, polygon, polygonKey]);

  return { layers, estimates, polygon };
}

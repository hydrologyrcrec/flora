// File: frontend/components/updated-ui/products/arcgis-legend.tsx

"use client";

import { useEffect, useMemo, useState } from "react";

import type {
  DisplaySource,
  MapDisplaySource,
} from "@/types/main";
import { useMapSourceStore } from "@/stores/map-source-store";

import FeatureContainer from "../feature-container";
import FeatureTitle from "./feature-title";

const ARCGIS_LEGEND_PATH =
  "/MapServer/legend?f=pjson";

type ArcGisLegendSymbol = {
  label?: string;
  imageData?: string;
  contentType?: string;
  width?: number;
  height?: number;
};

type ArcGisLegendLayer = {
  layerId?: number;
  layerName?: string;
  legend?: ArcGisLegendSymbol[];
};

type ArcGisLegendResponse = {
  layers?: ArcGisLegendLayer[];
  error?: {
    message?: string;
  };
};

function isWebLayerSource(
  source: DisplaySource,
): source is MapDisplaySource {
  return source.dsType === "weblayer";
}

function getLegendUrl(
  source: MapDisplaySource,
): string | null {
  if (source.dsType !== "weblayer") {
    return null;
  }

  const baseUrl = source.dsUrl
    .trim()
    .replace(/\/+$/, "");

  const fileName = source.fileName.trim();

  if (!baseUrl || !fileName) {
    return null;
  }

  return `${baseUrl}/${encodeURIComponent(
    fileName,
  )}${ARCGIS_LEGEND_PATH}`;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : String(error);
}

function ArcGisLayerLegend({
  source,
}: {
  source: MapDisplaySource;
}) {
  const [legend, setLegend] =
    useState<ArcGisLegendResponse | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const legendUrl = getLegendUrl(source);

useEffect(() => {
  if (!legendUrl) {
    setLegend(null);
    setError("Legend URL is unavailable.");
    return;
  }

  const controller = new AbortController();

  async function loadLegend(url: string) {
    try {
      setLegend(null);
      setError(null);

      const response = await fetch(url, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(
          `Legend request failed with status ${response.status}.`,
        );
      }

      const data =
        (await response.json()) as ArcGisLegendResponse;

      if (data.error?.message) {
        throw new Error(data.error.message);
      }

      setLegend(data);
    } catch (requestError: unknown) {
      if (controller.signal.aborted) {
        return;
      }

      setError(getErrorMessage(requestError));
    }
  }

  void loadLegend(legendUrl);

  return () => {
    controller.abort();
  };
}, [legendUrl]);

  return (
    <section
      aria-label={`${source.dsLabel} legend`}
      className="flex flex-col gap-2"
    >
      <h3 className="break-words text-sm font-semibold text-white">
        {source.dsLabel}
      </h3>

      {!legend && !error && (
        <p
          className="text-xs text-[#7B8783]"
          role="status"
        >
          Loading legend…
        </p>
      )}

      {error && (
        <p className="text-xs text-red-400">
          Unable to load legend.
        </p>
      )}

      {legend?.layers?.flatMap((layer, layerIndex) =>
        (layer.legend ?? []).map(
          (symbol, symbolIndex) => {
            const label =
              symbol.label?.trim() ||
              layer.layerName?.trim() ||
              "Map category";

            const imageSource = symbol.imageData
              ? `data:${
                  symbol.contentType || "image/png"
                };base64,${symbol.imageData}`
              : null;

            return (
              <div
                key={`${layer.layerId ?? layerIndex}-${symbolIndex}`}
                className="flex min-w-0 items-center gap-3"
              >
                {imageSource ? (
                  // ArcGIS provides each legend swatch as base64 image data.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageSource}
                    alt=""
                    width={symbol.width ?? 20}
                    height={symbol.height ?? 20}
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                ) : (
                  <span
                    className="h-5 w-5 shrink-0 rounded border border-[#596362]"
                    aria-hidden="true"
                  />
                )}

                <span className="min-w-0 break-words text-sm text-[#B8C1BE]">
                  {label}
                </span>
              </div>
            );
          },
        ),
      )}
    </section>
  );
}

export default function ArcGisLegend() {
  const selectedSources = useMapSourceStore(
    (state) => state.selectedSources,
  );

  const selectedWebLayers = useMemo(
    () =>
      Object.values(selectedSources).filter(
        isWebLayerSource,
      ),
    [selectedSources],
  );

  if (selectedWebLayers.length === 0) {
    return null;
  }

  return (
    <FeatureContainer className="flex max-h-[260px] w-[300px] flex-col gap-2 py-4">
      <FeatureTitle name="Legend" />

      <hr className="mx-auto my-1 w-9/10 border border-[#303938]" />

      <div className="hide-scrollbar flex flex-col gap-4 overflow-y-auto px-4">
        {selectedWebLayers.map((source) => (
          <ArcGisLayerLegend
            key={source.dsId}
            source={source}
          />
        ))}
      </div>
    </FeatureContainer>
  );
}
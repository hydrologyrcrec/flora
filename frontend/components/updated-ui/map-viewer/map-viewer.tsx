// File: frontend/components/updated-ui/map-viewer/map-viewer.tsx

"use client";

import { useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  ZoomControl,
} from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

import type {
  DisplaySource,
  MapDisplaySource,
} from "@/types/main";
import { useMapSourceStore } from "@/stores/map-source-store";
import { useMapPolygonStore } from "@/stores/map-polygon-store";

import COGViewer from "@/components/CogTiffViewer";
import GeoJsonViewer from "@/components/GeoJsonViewer";
import FloridaBoundary from "./florida-boundary";
import PolygonDrawingControls from "./polygon-drawing-controls";
import PolygonDrawingLayer from "./polygon-drawing-layer";
import LayerClipPane, {
  SELECTED_LAYER_CLIP_PANE,
} from "./layer-clip-pane";

const FLORIDA_BOUNDS: LatLngBoundsExpression = [
  [24.2, -87.8],
  [32.1, -79.8],
];

const S3_BASE_URL =
  process.env.NEXT_PUBLIC_S3_URL?.replace(/\/$/, "");

function isRasterSource(
  source: DisplaySource,
): source is MapDisplaySource {
  return source.dsType === "raster";
}

function isGeoJsonSource(
  source: DisplaySource,
): source is MapDisplaySource {
  return source.dsType === "geojson";
}

function isWebLayerSource(
  source: DisplaySource,
): source is MapDisplaySource {
  return source.dsType === "weblayer";
}

function getRasterUrl(
  source: MapDisplaySource,
): string | null {
  if (source.dsType !== "raster") {
    return null;
  }

  const directUrl = source.dsUrl.trim();

  if (directUrl) {
    return directUrl;
  }

  if (!S3_BASE_URL) {
    return null;
  }

  return `${S3_BASE_URL}/cogs/${encodeURIComponent(
    source.fileName,
  )}`;
}

function getGeoJsonUrl(
  source: MapDisplaySource,
): string | null {
  if (source.dsType !== "geojson") {
    return null;
  }

  const directUrl = source.dsUrl.trim();

  if (directUrl) {
    return directUrl;
  }

  if (!S3_BASE_URL) {
    return null;
  }

  return `${S3_BASE_URL}/geojson/${encodeURIComponent(
    source.fileName,
  )}`;
}

function getWebLayerUrl(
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
  )}/MapServer/tile/{z}/{y}/{x}`;
}

export default function MapViewer() {
  const selectedSources = useMapSourceStore(
    (state) => state.selectedSources,
  );

  const shouldClipSelectedLayers = useMapPolygonStore(
    (state) =>
      state.isComplete &&
      state.coordinates.length >= 3,
  );

  const selectedLayerPane = shouldClipSelectedLayers
    ? SELECTED_LAYER_CLIP_PANE
    : undefined;

  const selectedCogs = useMemo(
    () =>
      Object.values(selectedSources).filter(
        isRasterSource,
      ),
    [selectedSources],
  );

  const selectedGeoJsonLayers = useMemo(
    () =>
      Object.values(selectedSources).filter(
        isGeoJsonSource,
      ),
    [selectedSources],
  );

  const selectedWebLayers = useMemo(
    () =>
      Object.values(selectedSources).filter(
        isWebLayerSource,
      ),
    [selectedSources],
  );

  return (
    <div className="map-viewer h-screen w-full">
      <MapContainer
        bounds={FLORIDA_BOUNDS}
        maxBounds={FLORIDA_BOUNDS}
        maxBoundsViscosity={1}
        zoomControl={false}
        zoom={7}
        minZoom={7}
        maxZoom={18}
        scrollWheelZoom
        dragging
        doubleClickZoom
        touchZoom
        boxZoom
        keyboard
        className="h-full w-full"
      >
        {/* Basemap must remain below selected layers. */}
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Esri World Imagery"
          maxNativeZoom={18}
          maxZoom={18}
        />

        <LayerClipPane />

        {selectedWebLayers.map((source, index) => {
          const url = getWebLayerUrl(source);

          if (!url) {
            return null;
          }

          const layerProps = selectedLayerPane
            ? { pane: selectedLayerPane }
            : {};

          return (
            <TileLayer
              key={`${source.dsId}-${
                shouldClipSelectedLayers ? "clipped" : "full"
              }`}
              url={url}
              attribution="ArcGIS"
              opacity={1}
              zIndex={200 + index}
              {...layerProps}
            />
          );
        })}

        {selectedCogs.map((source, index) => {
          const url = getRasterUrl(source);

          if (!url) {
            return null;
          }

          return (
            <COGViewer
              key={source.dsId}
              url={url}
              resolution={128}
              opacity={1}
              fitBounds={false}
              zIndex={300 + index}
              pane={selectedLayerPane}
            />
          );
        })}

        {selectedGeoJsonLayers.map((source) => {
          const url = getGeoJsonUrl(source);

          if (!url) {
            return null;
          }

          return (
            <GeoJsonViewer
              key={source.dsId}
              url={url}
              fitBounds={false}
              showPopups
              pane={selectedLayerPane}
            />
          );
        })}

        <PolygonDrawingLayer />

        {/* Keep the Florida outline above product layers. */}
        <FloridaBoundary />

        <PolygonDrawingControls />
        <ZoomControl position="topright" />
      </MapContainer>
    </div>
  );
}
// File: frontend/components/updated-ui/map-viewer/map-viewer.tsx

"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, ZoomControl, useMap } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

import type { DisplaySource, MapDisplaySource } from "@/types/main";
import { useMapSourceStore } from "@/stores/map-source-store";
import { useMapPolygonStore } from "@/stores/map-polygon-store";
import { getArcGisTileUrl } from "@/lib/arcgis-web-layer";

import COGViewer from "@/components/CogTiffViewer";
import GeoJsonViewer from "@/components/GeoJsonViewer";

import FloridaBoundary from "./florida-boundary";
import PolygonDrawingControls from "./polygon-drawing-controls";
import PolygonDrawingLayer from "./polygon-drawing-layer";
import LayerClipPane, { SELECTED_LAYER_CLIP_PANE } from "./layer-clip-pane";
import MapAddressSearchControl from "./map-address-search-control";

const FLORIDA_BOUNDS: LatLngBoundsExpression = [
  [24.2, -87.8],
  [32.1, -79.8],
];

const S3_BASE_URL = process.env.NEXT_PUBLIC_S3_URL?.replace(/\/$/, "");

function isRasterSource(source: DisplaySource): source is MapDisplaySource {
  return source.dsType === "raster";
}

function isGeoJsonSource(source: DisplaySource): source is MapDisplaySource {
  return source.dsType === "geojson";
}

function isWebLayerSource(source: DisplaySource): source is MapDisplaySource {
  return source.dsType === "weblayer";
}

function getRasterUrl(source: MapDisplaySource): string | null {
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

  return `${S3_BASE_URL}/cogs/${encodeURIComponent(source.fileName)}`;
}

function getGeoJsonUrl(source: MapDisplaySource): string | null {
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

  return `${S3_BASE_URL}/geojson/${encodeURIComponent(source.fileName)}`;
}

/*
 * Keeps Florida completely visible when the viewport changes.
 *
 * Mobile:  < 768px
 * Tablet:  768px - 1279px
 * Desktop: >= 1280px
 */
function ResponsiveMapViewport() {
  const map = useMap();

  useEffect(() => {
    const updateMapViewport = () => {
      const width = window.innerWidth;

      let minZoom: number;

      if (width < 768) {
        minZoom = 5.5;
      } else if (width <= 1024) {
        minZoom = 6.25;
      } else if (width <= 1296) {
        minZoom = 6.5;
      } else {
        minZoom = 7;
      }

      map.setMinZoom(minZoom);
      map.setMaxZoom(18);

      /*
       * Leaflet must recalculate its dimensions after viewport changes.
       */
      map.invalidateSize();

      /*
       * Let Leaflet determine the appropriate zoom needed to show
       * the complete Florida bounding box.
       */
      map.fitBounds(FLORIDA_BOUNDS, {
        padding: [16, 16],
        animate: false,
      });
    };

    updateMapViewport();

    window.addEventListener("resize", updateMapViewport);

    return () => {
      window.removeEventListener("resize", updateMapViewport);
    };
  }, [map]);

  return null;
}

export default function MapViewer() {
  const selectedSources = useMapSourceStore((state) => state.selectedSources);

  const shouldClipSelectedLayers = useMapPolygonStore(
    (state) => state.isComplete && state.coordinates.length >= 3,
  );

  const selectedLayerPane = shouldClipSelectedLayers
    ? SELECTED_LAYER_CLIP_PANE
    : undefined;

  const selectedCogs = useMemo(
    () => Object.values(selectedSources).filter(isRasterSource),
    [selectedSources],
  );

  const selectedGeoJsonLayers = useMemo(
    () => Object.values(selectedSources).filter(isGeoJsonSource),
    [selectedSources],
  );

  const selectedWebLayers = useMemo(
    () => Object.values(selectedSources).filter(isWebLayerSource),
    [selectedSources],
  );

  return (
    <div className="map-viewer h-full w-full">
      <MapContainer
        bounds={FLORIDA_BOUNDS}
        maxBounds={FLORIDA_BOUNDS}
        maxBoundsViscosity={1}
        zoomControl={false}
        minZoom={5}
        maxZoom={18}
        scrollWheelZoom
        dragging
        doubleClickZoom
        touchZoom
        boxZoom
        keyboard
        className="h-full w-full"
      >
        <ResponsiveMapViewport />

        {/* Basemap must remain below selected layers. */}
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Esri World Imagery"
          maxNativeZoom={18}
          maxZoom={18}
        />

        <LayerClipPane />

        {selectedWebLayers.map((source, index) => {
          const url = getArcGisTileUrl(source);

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
        <MapAddressSearchControl />
        <ZoomControl position="topright" />
      </MapContainer>
    </div>
  );
}

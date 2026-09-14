"use client";

import { useEffect } from "react";
import L from "leaflet";
import { useMap } from "react-leaflet";
import type { CircleMarkerOptions, GeoJSONOptions, PathOptions } from "leaflet";
import type { GeoJsonObject, GeoJsonProperties } from "geojson";

export type GeoJsonViewerProps = {
  url: string;
  fitBounds?: boolean;
  showPopups?: boolean;
  pathStyle?: PathOptions;
  pointStyle?: CircleMarkerOptions;
  pane?: string;
};

const DEFAULT_PATH_STYLE: PathOptions = {
  color: "#3b82f6",
  weight: 2,
  opacity: 1,
  fillColor: "#3b82f6",
  fillOpacity: 0.2,
};

const DEFAULT_POINT_STYLE: CircleMarkerOptions = {
  radius: 5,
  fillColor: "#3b82f6",
  color: "#ffffff",
  weight: 1,
  opacity: 1,
  fillOpacity: 0.8,
};

const VALID_GEOJSON_TYPES = new Set([
  "Feature",
  "FeatureCollection",
  "GeometryCollection",
  "Point",
  "MultiPoint",
  "LineString",
  "MultiLineString",
  "Polygon",
  "MultiPolygon",
]);

function isGeoJsonObject(value: unknown): value is GeoJsonObject {
  if (typeof value !== "object" || value === null || !("type" in value)) {
    return false;
  }

  const type = (value as { type?: unknown }).type;

  return typeof type === "string" && VALID_GEOJSON_TYPES.has(type);
}

function formatPropertyValue(value: unknown): string {
  if (value === null || value === undefined) {
    return "—";
  }

  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  return String(value);
}

function createPopupContent(
  properties: GeoJsonProperties,
): HTMLDivElement | null {
  if (!properties || Object.keys(properties).length === 0) {
    return null;
  }

  const container = document.createElement("div");

  for (const [key, value] of Object.entries(properties)) {
    const row = document.createElement("div");
    const label = document.createElement("strong");
    const content = document.createElement("span");

    label.textContent = `${key}: `;
    content.textContent = formatPropertyValue(value);

    row.append(label, content);
    container.append(row);
  }

  return container;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export default function GeoJsonViewer({
  url,
  fitBounds = false,
  showPopups = true,
  pathStyle = DEFAULT_PATH_STYLE,
  pointStyle = DEFAULT_POINT_STYLE,
  pane
}: GeoJsonViewerProps) {
  const map = useMap();

  useEffect(() => {
    const abortController = new AbortController();

    let layer: L.GeoJSON | null = null;
    let isCancelled = false;

    async function loadGeoJson() {
      try {
        const response = await fetch(url, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(
            `GeoJSON request failed with status ${response.status}`,
          );
        }

        const data: unknown = await response.json();

        if (!isGeoJsonObject(data)) {
          throw new Error("The response is not a valid GeoJSON object.");
        }

        if (isCancelled) {
          return;
        }

        const options: GeoJSONOptions = {
          style: pane
            ? {
                ...pathStyle,
                pane,
              }
            : pathStyle,

          pointToLayer: (_feature, latlng) =>
            L.circleMarker(
              latlng,
              pane
                ? {
                    ...pointStyle,
                    pane,
                  }
                : pointStyle,
            ),

          onEachFeature: (feature, featureLayer) => {
            if (!showPopups) {
              return;
            }

            const popupContent = createPopupContent(feature.properties);

            if (popupContent) {
              featureLayer.bindPopup(popupContent);
            }
          },
        };

        layer = L.geoJSON(data, options);
        layer.addTo(map);

        if (fitBounds) {
          const bounds = layer.getBounds();

          if (bounds.isValid()) {
            map.fitBounds(bounds);
          }
        }
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        if (!isCancelled) {
          console.error(
            `Unable to load GeoJSON from "${url}": ${getErrorMessage(error)}`,
          );
        }
      }
    }

    void loadGeoJson();

    return () => {
      isCancelled = true;
      abortController.abort();

      if (layer && map.hasLayer(layer)) {
        map.removeLayer(layer);
      }
    };
  }, [fitBounds, map, pane, pathStyle, pointStyle, showPopups, url]);

  return null;
}

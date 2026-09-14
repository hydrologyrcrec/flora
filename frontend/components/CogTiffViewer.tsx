"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import parseGeoraster from "georaster";
import GeoRasterLayer from "georaster-layer-for-leaflet";

export type COGViewerProps = {
  url: string;
  opacity?: number;
  resolution?: number;
  fitBounds?: boolean;
  zIndex?: number;
  pane?: string;
};

const TRANSPARENT_PIXEL = "rgba(0, 0, 0, 0)";

const MIN_PIXEL_VALUE = 0;
const MAX_PIXEL_VALUE = 1000;
const GAMMA = 0.7;

function pixelValueToColor(values: number[]): string {
  const value = values[0];

  if (value === undefined || !Number.isFinite(value) || value === 0) {
    return TRANSPARENT_PIXEL;
  }

  const normalized =
    (value - MIN_PIXEL_VALUE) / (MAX_PIXEL_VALUE - MIN_PIXEL_VALUE);

  const clamped = Math.min(1, Math.max(0, normalized));

  const gammaCorrected = Math.pow(clamped, GAMMA);

  const grayscaleValue = Math.round(gammaCorrected * 255);

  return `rgb(${grayscaleValue}, ${grayscaleValue}, ${grayscaleValue})`;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

export default function COGViewer({
  url,
  opacity = 1,
  resolution = 128,
  fitBounds = false,
  zIndex = 200,
  pane
}: COGViewerProps) {
  const map = useMap();

  useEffect(() => {
    let layer: GeoRasterLayer | null = null;
    let isCancelled = false;

    async function loadRaster() {
      try {
        const raster = await parseGeoraster(url);

        /*
         * The URL may have changed or the component may have
         * unmounted while the raster was loading.
         */
        if (isCancelled) {
          return;
        }

        layer = new GeoRasterLayer({
          georaster: raster,
          resolution,
          opacity,
          zIndex,
          pixelValuesToColorFn: pixelValueToColor,
          ...(pane ? { pane } : {}),
        });

        layer.addTo(map);

        if (fitBounds) {
          map.fitBounds(layer.getBounds());
        }
      } catch (error: unknown) {
        if (isCancelled) {
          return;
        }

        const message = getErrorMessage(error);

        if (message.includes("EPSG:32767")) {
          console.warn(
            "The COG uses the unrecognized EPSG:32767 projection and may be misaligned.",
          );
          return;
        }

        console.error(`Unable to load COG from "${url}":`, error);
      }
    }

    void loadRaster();

    return () => {
      isCancelled = true;

      if (layer && map.hasLayer(layer)) {
        map.removeLayer(layer);
      }
    };
  }, [fitBounds, map, opacity, pane, resolution, url, zIndex]);

  return null;
}

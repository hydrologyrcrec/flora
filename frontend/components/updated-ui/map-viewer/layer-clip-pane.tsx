// File: frontend/components/updated-ui/map-viewer/layer-clip-pane.tsx

"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

import { useMapPolygonStore } from "@/stores/map-polygon-store";

export const SELECTED_LAYER_CLIP_PANE =
  "selected-layer-clip-pane";

const CLIP_PANE_Z_INDEX = 350;

export default function LayerClipPane() {
  const map = useMap();

  const coordinates = useMapPolygonStore(
    (state) => state.coordinates,
  );

  const isComplete = useMapPolygonStore(
    (state) => state.isComplete,
  );

  /*
   * Create the pane once when the map becomes available.
   */
  useEffect(() => {
    let clipPane = map.getPane(
      SELECTED_LAYER_CLIP_PANE,
    );

    if (!clipPane) {
      clipPane = map.createPane(
        SELECTED_LAYER_CLIP_PANE,
      );
    }

    if (!clipPane) {
      return;
    }

    // Above map imagery but below the Florida boundary.
    clipPane.style.zIndex = String(
      CLIP_PANE_Z_INDEX,
    );
  }, [map]);

  /*
   * Update the pane's clipping polygon whenever the
   * polygon or map viewport changes.
   */
  useEffect(() => {
    const clipPane = map.getPane(
      SELECTED_LAYER_CLIP_PANE,
    );

    if (!clipPane) {
      return;
    }

    const shouldClip =
      isComplete && coordinates.length >= 3;

    function updateClipPath(
      targetPane: HTMLElement,
    ) {
      if (!shouldClip) {
        targetPane.style.removeProperty(
          "clip-path",
        );

        targetPane.style.removeProperty(
          "-webkit-clip-path",
        );

        return;
      }

      const points = coordinates.map(
        ([longitude, latitude]) =>
          map.latLngToLayerPoint([
            latitude,
            longitude,
          ]),
      );

      const clipPath = `polygon(${points
        .map(
          (point) =>
            `${point.x}px ${point.y}px`,
        )
        .join(", ")})`;

      targetPane.style.clipPath = clipPath;

      targetPane.style.setProperty(
        "-webkit-clip-path",
        clipPath,
      );
    }

    const handleViewportChange = () => {
      updateClipPath(clipPane);
    };

    handleViewportChange();

    map.on(
      "move zoom viewreset resize",
      handleViewportChange,
    );

    return () => {
      map.off(
        "move zoom viewreset resize",
        handleViewportChange,
      );
    };
  }, [coordinates, isComplete, map]);

  return null;
}
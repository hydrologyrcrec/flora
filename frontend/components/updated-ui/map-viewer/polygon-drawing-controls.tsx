// File: frontend/components/updated-ui/map-viewer/polygon-drawing-controls.tsx

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import L from "leaflet";
import { Pentagon, Redo2, Trash2, Undo2 } from "lucide-react";
import { useMap } from "react-leaflet";

import { useMapPolygonStore } from "@/stores/map-polygon-store";

export default function PolygonDrawingControls() {
  const map = useMap();
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  const coordinates = useMapPolygonStore(
    (state) => state.coordinates,
  );
  const redoCoordinates = useMapPolygonStore(
    (state) => state.redoCoordinates,
  );
  const isDrawing = useMapPolygonStore(
    (state) => state.isDrawing,
  );
  const isComplete = useMapPolygonStore(
    (state) => state.isComplete,
  );
  const toggleDrawing = useMapPolygonStore(
    (state) => state.toggleDrawing,
  );
  const undoPoint = useMapPolygonStore(
    (state) => state.undoPoint,
  );
  const redoPoint = useMapPolygonStore(
    (state) => state.redoPoint,
  );
  const deletePolygon = useMapPolygonStore(
    (state) => state.deletePolygon,
  );

  useEffect(() => {
    const control = new L.Control({ position: "topright" });

    control.onAdd = () => {
      const controlContainer = L.DomUtil.create(
        "div",
        "leaflet-control polygon-drawing-control",
      );

      // Prevent control interaction from creating polygon points or zooming the map.
      L.DomEvent.disableClickPropagation(controlContainer);
      L.DomEvent.disableScrollPropagation(controlContainer);

      return controlContainer;
    };

    control.addTo(map);

    const controlContainer = control.getContainer();

    if (controlContainer) {
      // Keep this four-button group above Leaflet's zoom control.
      controlContainer.parentElement?.prepend(controlContainer);
      setContainer(controlContainer as HTMLDivElement);
    }

    return () => {
      control.remove();
    };
  }, [map]);

  if (!container) {
    return null;
  }

  return createPortal(
    <>
      <button
        type="button"
        className={isDrawing ? "is-active" : undefined}
        aria-label={isDrawing ? "Pause polygon drawing" : "Draw polygon"}
        aria-pressed={isDrawing}
        title={isDrawing ? "Pause polygon drawing" : "Draw polygon"}
        disabled={isComplete}
        onClick={toggleDrawing}
      >
        <Pentagon size={18} aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label="Undo last polygon point"
        title="Undo last polygon point"
        disabled={coordinates.length === 0}
        onClick={undoPoint}
      >
        <Undo2 size={18} aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label="Redo polygon point"
        title="Redo polygon point"
        disabled={redoCoordinates.length === 0}
        onClick={redoPoint}
      >
        <Redo2 size={18} aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label="Delete polygon"
        title="Delete polygon"
        disabled={coordinates.length === 0}
        onClick={deletePolygon}
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </>,
    container,
  );
}

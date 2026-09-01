// File: frontend/components/updated-ui/map-viewer/polygon-drawing-layer.tsx

"use client";

import L from "leaflet";
import {
  CircleMarker,
  Polygon,
  Polyline,
  useMapEvents,
} from "react-leaflet";
import type { LatLngTuple } from "leaflet";

import { useMapPolygonStore } from "@/stores/map-polygon-store";

const POLYGON_STYLE = {
  color: "#83e5b5",
  fillColor: "#83e5b5",
  fillOpacity: 0.2,
  weight: 2,
};

export default function PolygonDrawingLayer() {
  const coordinates = useMapPolygonStore(
    (state) => state.coordinates,
  );
  const isDrawing = useMapPolygonStore(
    (state) => state.isDrawing,
  );
  const isComplete = useMapPolygonStore(
    (state) => state.isComplete,
  );
  const addPoint = useMapPolygonStore(
    (state) => state.addPoint,
  );
  const completePolygon = useMapPolygonStore(
    (state) => state.completePolygon,
  );

  useMapEvents({
    click(event) {
      if (isDrawing && !isComplete) {
        addPoint([event.latlng.lng, event.latlng.lat]);
      }
    },
  });

  const latLngs: LatLngTuple[] = coordinates.map(
    ([longitude, latitude]) => [latitude, longitude],
  );

  if (latLngs.length === 0) {
    return null;
  }

  return (
    <>
      {isComplete ? (
        <Polygon positions={latLngs} pathOptions={POLYGON_STYLE} />
      ) : (
        <Polyline positions={latLngs} pathOptions={POLYGON_STYLE} />
      )}

      {!isComplete &&
        latLngs.map((position, index) => {
          const isFirstPoint = index === 0;

          return (
            <CircleMarker
              key={`${position[0]}-${position[1]}-${index}`}
              center={position}
              radius={isFirstPoint ? 7 : 5}
              bubblingMouseEvents={false}
              pathOptions={{
                color: "#ffffff",
                fillColor: isFirstPoint ? "#83e5b5" : "#0e1212",
                fillOpacity: 1,
                weight: 2,
              }}
              eventHandlers={
                isFirstPoint && isDrawing && latLngs.length >= 3
                  ? {
                      click(event) {
                        L.DomEvent.stopPropagation(event.originalEvent);
                        completePolygon();
                      },
                    }
                  : undefined
              }
            />
          );
        })}
    </>
  );
}

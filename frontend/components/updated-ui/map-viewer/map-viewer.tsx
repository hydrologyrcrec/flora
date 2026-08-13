"use client";

import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import FloridaBoundary from "./florida-boundary";
import COGViewer from "@/components/CogTiffViewer";

const FLORIDA_BOUNDS: LatLngBoundsExpression = [
  [24.2, -87.8], // Southwest
  [32.1, -79.8], // Northeast
];

export default function MapViewer() {
  const s3BaseUrl = process.env.NEXT_PUBLIC_S3_URL;
  const floodInventoryCogUrl = s3BaseUrl
    ? `${s3BaseUrl}/cogs/Flood_inventory_map_cog.tif`
    : null;
  return (
    <div className="h-screen w-full">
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
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}.png"
          maxNativeZoom={18}
          maxZoom={18}
        />
        <FloridaBoundary />
        <ZoomControl position="bottomright" />
        {floodInventoryCogUrl && (
          <COGViewer url={floodInventoryCogUrl} resolution={128} opacity={1} />
        )}
      </MapContainer>
    </div>
  );
}

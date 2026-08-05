"use client";

import { useEffect, useState } from "react";
import { GeoJSON } from "react-leaflet";
import type { GeoJsonObject } from "geojson";

export default function FloridaBoundary() {
  const [boundary, setBoundary] = useState<GeoJsonObject | null>(null);

  useEffect(() => {
    async function loadBoundary() {
      const response = await fetch("/data/florida-boundary.geojson");
      if (!response.ok) {
        throw new Error(`Could not load Florida boundary: ${response.status}`);
      }
      const data = (await response.json()) as GeoJsonObject;
      setBoundary(data);
    }
    loadBoundary().catch((error) => {
      console.error("Florida boundary error:", error);
    });
  }, []);

  if (!boundary) return null;

  return (
    <GeoJSON
      data={boundary}
      interactive={false}
      style={{
        color: "black",
        weight: 1.25,
        opacity: 10,
        fill: false,
        fillOpacity: 0,
      }}
    />
  );
}

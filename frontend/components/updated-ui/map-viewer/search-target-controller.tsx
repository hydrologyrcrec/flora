"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

import { useAddressSearchStore } from "@/stores/address-search-store";

const SEARCH_RESULT_MAX_ZOOM = 18;
const SEARCH_RESULT_PADDING: [number, number] = [30, 30];

function isBoundingBox(
  value: number[] | undefined,
): value is [number, number, number, number] {
  return value?.length === 4 && value.every(Number.isFinite);
}

export default function SearchTargetController() {
  const map = useMap();
  const searchTarget = useAddressSearchStore((state) => state.searchTarget);

  useEffect(() => {
    if (!searchTarget) {
      return;
    }

    if (isBoundingBox(searchTarget.boundingBox)) {
      const [south, north, west, east] = searchTarget.boundingBox;

      map.fitBounds(
        [
          [south, west],
          [north, east],
        ],
        {
          maxZoom: SEARCH_RESULT_MAX_ZOOM,
          padding: SEARCH_RESULT_PADDING,
        },
      );

      return;
    }

    map.flyTo(
      [searchTarget.lat, searchTarget.lng],
      SEARCH_RESULT_MAX_ZOOM,
      { duration: 1.2 },
    );
  }, [map, searchTarget]);

  return null;
}

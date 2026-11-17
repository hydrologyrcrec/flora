"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Control, DomEvent, DomUtil } from "leaflet";
import { useMap } from "react-leaflet";

import { AddressSearchBar } from "@/components/updated-ui/address-search/address-search-bar";
import type { GeocodeResult } from "@/components/updated-ui/address-search/address-search.types";

const SEARCH_RESULT_MAX_ZOOM = 18;
const SEARCH_RESULT_PADDING: [number, number] = [30, 30];

/*
 * The map-control column is 42px wide:
 * 38px button + 2px border on each side.
 *
 * Adding 8px creates the same gap that exists between
 * the map controls and the active-product panel.
 */
const SEARCH_CONTROL_RIGHT = 42 + 8;

function isBoundingBox(
  value: number[] | undefined,
): value is [number, number, number, number] {
  return value?.length === 4 && value.every(Number.isFinite);
}

export default function MapAddressSearchControl() {
  const map = useMap();

  const [controlContainer, setControlContainer] =
    useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const control = new Control({
      position: "topright",
    });

    control.onAdd = () => {
      const container = DomUtil.create(
        "div",
        "leaflet-control map-address-search-control",
      );

      /*
       * Position relative to Leaflet's existing top-right
       * control corner—not relative to the entire map.
       */
      container.style.position = "absolute";
      container.style.top = "0";
      container.style.right = `${SEARCH_CONTROL_RIGHT}px`;
      container.style.width = "300px";
      container.style.margin = "0";

      DomEvent.disableClickPropagation(container);
      DomEvent.disableScrollPropagation(container);

      setControlContainer(container);

      return container;
    };

    control.addTo(map);

    return () => {
      control.remove();
    };
  }, [map]);

  const handleLocationSelected = useCallback(
    (result: GeocodeResult) => {
      if (isBoundingBox(result.boundingBox)) {
        const [south, north, west, east] = result.boundingBox;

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

      map.flyTo([result.lat, result.lng], SEARCH_RESULT_MAX_ZOOM, {
        duration: 1.2,
      });
    },
    [map],
  );

  if (!controlContainer) {
    return null;
  }

  return createPortal(
    <AddressSearchBar onLocationSelected={handleLocationSelected} />,
    controlContainer,
  );
}

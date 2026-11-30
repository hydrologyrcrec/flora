"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { createPortal, flushSync } from "react-dom";
import { Control, DomEvent, DomUtil } from "leaflet";
import { useMap } from "react-leaflet";
import { SearchIcon } from "@/components/updated-ui/address-search/search-icon";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [sheetViewport, setSheetViewport] = useState<{
    bottom: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const desktopView = window.matchMedia("(min-width: 768px)");

    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    desktopView.addEventListener("change", closeOnDesktop);

    return () => {
      desktopView.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      setSheetViewport(null);
      return;
    }

    const viewport = window.visualViewport;
    if (!viewport) return;

    const updateViewport = () => {
      setSheetViewport({
        bottom: Math.max(
          0,
          window.innerHeight - viewport.offsetTop - viewport.height,
        ),
        height: Math.min(window.innerHeight * 0.72, viewport.height),
      });
    };

    updateViewport();
    viewport.addEventListener("resize", updateViewport);
    viewport.addEventListener("scroll", updateViewport);

    return () => {
      viewport.removeEventListener("resize", updateViewport);
      viewport.removeEventListener("scroll", updateViewport);
    };
  }, [mobileOpen]);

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
    const element = control.getContainer();
    if (element) {
      element.parentElement?.prepend(element);
    }

    return () => {
      control.remove();
    };
  }, [map]);

  const handleLocationSelected = useCallback(
    (result: GeocodeResult) => {
      setMobileOpen(false);

      if (isBoundingBox(result.boundingBox)) {
        // Keep the rest unchanged.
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

  return (
    <>
      {createPortal(
        <>
          <div className="hidden md:block">
            <AddressSearchBar onLocationSelected={handleLocationSelected} />
          </div>

          <button
            type="button"
            className="mobile-address-search-button md:hidden"
            aria-label="Search address"
            aria-expanded={mobileOpen}
            onClick={() => {
              flushSync(() => setMobileOpen(true));
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            <SearchIcon className="h-[18px] w-[18px]" />
          </button>
        </>,
        controlContainer,
      )}

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="bottom"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus({ preventScroll: true });
          }}
          style={
            sheetViewport
              ? {
                  bottom: sheetViewport.bottom,
                  height: sheetViewport.height,
                  maxHeight: sheetViewport.height,
                }
              : undefined
          }
          className="h-[72dvh] max-h-[72dvh] w-full gap-3 overflow-hidden border-x-0 border-b-0 border-t-2 border-[#596362] bg-[#0e1212f2] p-3 pt-12 text-white shadow-xl sm:max-w-none [&>button]:text-white"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Search an address</SheetTitle>
          </SheetHeader>

          <div className="flex min-h-0 flex-1 flex-col">
            <AddressSearchBar
              mobileSheet
              inputRef={inputRef}
              onLocationSelected={handleLocationSelected}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

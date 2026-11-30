"use client";

import type { AddressSearchResultsProps } from "./address-search.types";

function resultKey(latitude: number, longitude: number, label: string) {
  return `${latitude}:${longitude}:${label}`;
}

export function AddressSearchResults({
  id,
  results,
  onSelect,
  mobileSheet = false,
}: AddressSearchResultsProps & { mobileSheet?: boolean }) {
  if (results.length === 0) {
    return null;
  }

  return (
    <ul
      id={id}
      aria-label="Address search results"
      className={
        mobileSheet
          ? "m-0 mt-3 min-h-0 w-full flex-1 list-none overflow-y-auto rounded-2xl border-2 border-[#596362] bg-[#0e1212f2] p-1.5 shadow-none"
          : "absolute left-0 right-0 top-12 z-[2000] m-0 max-h-[270px] list-none overflow-y-auto rounded-2xl border-2 border-[#596362] bg-[#0e1212f2] p-1.5 shadow-none"
      }
    >
      {results.map((result) => (
        <li key={resultKey(result.lat, result.lng, result.label)}>
          <button
            type="button"
            onClick={() => onSelect(result)}
            className="w-full rounded-lg border-0 bg-transparent p-2.5 text-left text-sm leading-[1.35] text-white transition-colors hover:bg-white/[0.08] focus-visible:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-[#3b82f6]"
          >
            {result.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

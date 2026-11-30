"use client";

import { type FormEvent, type KeyboardEvent, type Ref, useId } from "react";

import { AddressSearchResults } from "./address-search-results";
import type { AddressSearchBarProps } from "./address-search.types";
import { SearchSubmitButton } from "./search-submit-button";
import { useAddressSearch } from "./use-address-search";
import { useClickOutside } from "./use-click-outside";

type AddressSearchBarViewProps = AddressSearchBarProps & {
  mobileSheet?: boolean;
  inputRef?: Ref<HTMLInputElement>;
};

export function AddressSearchBar({
  onLocationSelected,
  mobileSheet = false,
  inputRef,
}: AddressSearchBarViewProps) {
  const {
    query,
    results,
    loading,
    error,
    setQuery,
    search,
    selectResult,
    clearResults,
  } = useAddressSearch({ onLocationSelected });

  const searchContainerRef = useClickOutside<HTMLDivElement>(clearResults);

  const inputId = useId();
  const resultsId = `${inputId}-results`;
  const errorId = `${inputId}-error`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void search();
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      clearResults();
    }
  }

  return (
    <div
      ref={searchContainerRef}
      className={
        mobileSheet
          ? "flex min-h-0 w-full flex-1 flex-col"
          : "relative w-[300px] max-w-[calc(100vw-2rem)]"
      }
    >
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex h-10 shrink-0 overflow-hidden rounded-2xl border-2 border-[#596362] bg-[#0e1212d3] shadow-none"
      >
        <label htmlFor={inputId} className="sr-only">
          Search a Florida address
        </label>

        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="Search a Florida address"
          autoComplete="off"
          aria-controls={results.length > 0 ? resultsId : undefined}
          aria-expanded={results.length > 0}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 border-0 bg-transparent px-4 text-sm text-white outline-none placeholder:text-[#7B8783]"
        />

        <SearchSubmitButton loading={loading} />
      </form>

      {error && (
        <p
          id={errorId}
          role="alert"
          className={
            mobileSheet
              ? "m-0 mt-3 rounded-lg border border-[#596362] bg-[#0e1212f2] px-3 py-2 text-xs text-red-300"
              : "absolute right-0 top-12 z-[2000] m-0 rounded-lg border border-[#596362] bg-[#0e1212f2] px-3 py-2 text-xs text-red-300"
          }
        >
          {error}
        </p>
      )}
      <AddressSearchResults
        id={resultsId}
        results={results}
        onSelect={selectResult}
        mobileSheet={mobileSheet}
      />
    </div>
  );
}

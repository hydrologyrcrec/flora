import { create } from "zustand";

import type { GeocodeResult } from "@/components/updated-ui/address-search/address-search.types";

type AddressSearchState = {
  searchTarget: GeocodeResult | null;
  setSearchTarget: (searchTarget: GeocodeResult) => void;
  clearSearchTarget: () => void;
};

export const useAddressSearchStore = create<AddressSearchState>((set) => ({
  searchTarget: null,
  setSearchTarget: (searchTarget) => set({ searchTarget }),
  clearSearchTarget: () => set({ searchTarget: null }),
}));

import { create } from "zustand";
import type { DisplaySource } from "@/types/main";

type SelectedSources = Record<string, DisplaySource>;

type MapSourceStore = {
  selectedSources: SelectedSources;

  isSourceSelected: (sourceId: string) => boolean;

  setSourceSelected: (source: DisplaySource, checked: boolean) => void;

  clearSelectedSources: () => void;
};

export const useMapSourceStore = create<MapSourceStore>((set, get) => ({
  selectedSources: {},

  isSourceSelected: (sourceId) => Boolean(get().selectedSources[sourceId]),

  setSourceSelected: (source, checked) =>
    set((state) => {
      if (checked) {
        return {
          selectedSources: {
            ...state.selectedSources,
            [source.dsId]: source,
          },
        };
      }

      const selectedSources = {
        ...state.selectedSources,
      };

      delete selectedSources[source.dsId];

      return { selectedSources };
    }),

  clearSelectedSources: () =>
    set({
      selectedSources: {},
    }),
}));

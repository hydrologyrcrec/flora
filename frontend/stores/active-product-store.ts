import { create } from "zustand";
import { useMapSourceStore } from "./map-source-store";

type ActiveProductStore = {
  activeProductId: string | null;
  setActiveProductId: (productId: string) => void;
};

export const useActiveProductStore = create<ActiveProductStore>((set, get) => ({
  activeProductId: null,

  setActiveProductId: (productId) => {
    if (get().activeProductId === productId) {
      return;
    }

    // Remove map layers belonging to the previously active product.
    useMapSourceStore.getState().clearSelectedSources();

    set({
      activeProductId: productId,
    });
  },
}));

// File: frontend/stores/map-polygon-store.ts

import { create } from "zustand";

// Coordinates use GeoJSON order: [longitude, latitude].
export type PolygonCoordinate = [longitude: number, latitude: number];

type MapPolygonStore = {
  coordinates: PolygonCoordinate[];
  redoCoordinates: PolygonCoordinate[];
  isDrawing: boolean;
  isComplete: boolean;
  completionWasUndone: boolean;
  toggleDrawing: () => void;
  addPoint: (coordinate: PolygonCoordinate) => void;
  completePolygon: () => void;
  undoPoint: () => void;
  redoPoint: () => void;
  deletePolygon: () => void;
};

export const useMapPolygonStore = create<MapPolygonStore>((set) => ({
  coordinates: [],
  redoCoordinates: [],
  isDrawing: false,
  isComplete: false,
  completionWasUndone: false,

  toggleDrawing: () =>
    set((state) => {
      if (state.isComplete) {
        return state;
      }

      return { isDrawing: !state.isDrawing };
    }),

  addPoint: (coordinate) =>
    set((state) => {
      if (!state.isDrawing || state.isComplete) {
        return state;
      }

      return {
        coordinates: [...state.coordinates, coordinate],
        redoCoordinates: [],
        completionWasUndone: false,
      };
    }),

  completePolygon: () =>
    set((state) => {
      if (!state.isDrawing || state.coordinates.length < 3) {
        return state;
      }

      return {
        isDrawing: false,
        isComplete: true,
        redoCoordinates: [],
        completionWasUndone: false,
      };
    }),

  undoPoint: () =>
    set((state) => {
      const lastCoordinate =
        state.coordinates[state.coordinates.length - 1];

      if (!lastCoordinate) {
        return state;
      }

      return {
        coordinates: state.coordinates.slice(0, -1),
        redoCoordinates: [lastCoordinate, ...state.redoCoordinates],
        isDrawing: true,
        isComplete: false,
        completionWasUndone:
          state.completionWasUndone || state.isComplete,
      };
    }),

  redoPoint: () =>
    set((state) => {
      const [nextCoordinate, ...remainingRedoCoordinates] =
        state.redoCoordinates;

      if (!nextCoordinate) {
        return state;
      }

      const coordinates = [...state.coordinates, nextCoordinate];
      const shouldRestoreCompletion =
        state.completionWasUndone &&
        remainingRedoCoordinates.length === 0 &&
        coordinates.length >= 3;

      return {
        coordinates,
        redoCoordinates: remainingRedoCoordinates,
        isDrawing: !shouldRestoreCompletion,
        isComplete: shouldRestoreCompletion,
        completionWasUndone: shouldRestoreCompletion
          ? false
          : state.completionWasUndone,
      };
    }),

  deletePolygon: () =>
    set({
      coordinates: [],
      redoCoordinates: [],
      isDrawing: false,
      isComplete: false,
      completionWasUndone: false,
    }),
}));

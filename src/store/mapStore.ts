"use client";
import { create } from "zustand";

interface MapState {
  center: [number, number];
  setCenter: (center: [number, number]) => void;
}

export const useMapStore = create<MapState>((set) => ({
  center: [28.6139, 77.2090],
  setCenter: (center) => set({ center }),
}));

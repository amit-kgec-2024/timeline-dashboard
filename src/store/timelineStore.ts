"use client";
import { create } from "zustand";

interface TimelineState {
  selectedHours: number[];
  setSelectedHours: (hours: number[]) => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  selectedHours: [360],
  setSelectedHours: (hours) => set({ selectedHours: hours }),
}));

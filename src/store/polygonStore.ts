"use client";
import { create } from "zustand";
import { PolygonData, ColorRule } from "@/src/types/polygonTypes";

interface PolygonState {
  polygons: PolygonData[];
  addPolygon: (polygon: PolygonData) => void;
  deletePolygon: (id: string) => void;
  updatePolygonColor: (id: string, color: string) => void;
  updatePolygonRules: (id: string, rules: ColorRule[]) => void;
}

export const usePolygonStore = create<PolygonState>((set) => ({
  polygons: [],
  addPolygon: (polygon) => set((state) => ({ polygons: [...state.polygons, polygon] })),
  deletePolygon: (id) => set((state) => ({ polygons: state.polygons.filter((p) => p.id !== id) })),
  updatePolygonColor: (id, color) =>
    set((state) => ({
      polygons: state.polygons.map((p) => (p.id === id ? { ...p, color } : p)),
    })),
  updatePolygonRules: (id, rules) =>
    set((state) => ({
      polygons: state.polygons.map((p) => (p.id === id ? { ...p, rules } : p)),
    })),
}));

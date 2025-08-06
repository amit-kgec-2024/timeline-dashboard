import { LatLngTuple } from "leaflet";

export interface ColorRule {
  operator: "<" | "<=" | "=" | ">=" | ">";
  value: number;
  color: string;
}

export interface PolygonData {
  id: string;
  coordinates: LatLngTuple[];
  dataSource?: string;
  color?: string;
  rules?: ColorRule[];
}

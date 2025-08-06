"use client";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMapStore } from "@/src/store/mapStore";

function ResetCenterButton() {
  const center = useMapStore((s) => s.center);
  const map = useMap();
  return (
    <button
      onClick={() => map.setView(center)}
      className="absolute top-4 left-4 bg-white p-2 rounded shadow z-[999]"
    >
      Reset Center
    </button>
  );
}

export default function MapViewClient() {
  const center = useMapStore((s) => s.center);
  return (
    <div className="relative w-full h-[400px]">
      <MapContainer center={center} zoom={16} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <ResetCenterButton />
      </MapContainer>
    </div>
  );
}

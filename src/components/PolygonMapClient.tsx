"use client";

import { MapContainer, TileLayer, Polygon, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import L, { LatLng, LatLngTuple, LeafletEvent, Layer, LayerGroup } from "leaflet";
import "leaflet-draw";
import { useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { usePolygonStore } from "@/src/store/polygonStore";
import type { DrawEvents } from "leaflet"; 

function PolygonDrawHandler() {
  const map = useMap();
  const polygons = usePolygonStore((s) => s.polygons);
  const addPolygon = usePolygonStore((s) => s.addPolygon);
  const deletePolygon = usePolygonStore((s) => s.deletePolygon);

  useEffect(() => {
    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
      draw: {
        polygon: {
          allowIntersection: false,
          shapeOptions: { color: "purple" },
          showArea: true,
        },
        rectangle: false,
        polyline: false,
        circle: false,
        marker: false,
        circlemarker: false,
      },
      edit: { featureGroup: drawnItems },
    });

    map.addControl(drawControl);

    // ✅ Polygon Creation
    map.on(L.Draw.Event.CREATED, (event: LeafletEvent & { layer: L.Polygon }) => {
      const layer = event.layer;
      const coords: LatLngTuple[] = (layer.getLatLngs()[0] as LatLng[]).map(
        (latlng: LatLng) => [latlng.lat, latlng.lng]
      );

      if (coords.length < 3 || coords.length > 12) {
        alert("Polygon must have between 3 and 12 points.");
        return;
      }

      drawnItems.addLayer(layer);
      addPolygon({ id: uuidv4(), coordinates: coords, color: "purple" });
    });

    // ✅ Polygon Deletion
   map.on(L.Draw.Event.DELETED, ((e: DrawEvents.Deleted) => {
  e.layers.eachLayer((layer: Layer) => {
    if ("getLatLngs" in layer) {
      const coords: LatLngTuple[] = (
        (layer as L.Polygon).getLatLngs()[0] as LatLng[]
      ).map((latlng) => [latlng.lat, latlng.lng]);

      const match = polygons.find(
        (p) => JSON.stringify(p.coordinates) === JSON.stringify(coords)
      );
      if (match) {
        deletePolygon(match.id);
      }
    }
  });
}) as unknown as L.LeafletEventHandlerFn);

    return () => {
      map.removeControl(drawControl);
      map.removeLayer(drawnItems);
    };
  }, [map, addPolygon, deletePolygon, polygons]);

  return null;
}

export default function PolygonMapClient() {
  const polygons = usePolygonStore((s) => s.polygons);

  return (
    <div className="relative w-full h-[500px]">
      <MapContainer
        center={[28.6139, 77.209]}
        zoom={16}
        zoomControl={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Existing polygons */}
        {polygons.map((poly) => (
          <Polygon
            key={poly.id}
            positions={poly.coordinates}
            pathOptions={{ color: poly.color || "purple" }}
          />
        ))}

        {/* Drawing logic */}
        <PolygonDrawHandler />
      </MapContainer>
    </div>
  );
}

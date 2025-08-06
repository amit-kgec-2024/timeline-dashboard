"use client";
import { usePolygonStore } from "@/src/store/polygonStore";

export default function PolygonList() {
  const polygons = usePolygonStore((s) => s.polygons);
  const deletePolygon = usePolygonStore((s) => s.deletePolygon);

  return (
    <div className="p-4 bg-gray-100 rounded">
      <h3 className="font-bold mb-2">Polygons</h3>
      {polygons.length === 0 && <p>No polygons yet.</p>}
      <ul>
        {polygons.map((p) => (
          <li key={p.id} className="flex justify-between items-center mb-1">
            <span>{p.id}</span>
            <button onClick={() => deletePolygon(p.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

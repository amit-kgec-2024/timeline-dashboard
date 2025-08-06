"use client";
import { usePolygonStore } from "@/src/store/polygonStore";
import { ColorRule } from "@/src/types/polygonTypes";

export default function Sidebar() {
  const polygons = usePolygonStore((s) => s.polygons);
  const updatePolygonRules = usePolygonStore((s) => s.updatePolygonRules);

  const handleRuleChange = (
    id: string,
    index: number,
    key: keyof ColorRule,
    value: string | number
  ) => {
    const poly = polygons.find((p) => p.id === id);
    if (!poly) return;
    const rules = poly.rules ? [...poly.rules] : [];
    rules[index] = { ...rules[index], [key]: value };
    updatePolygonRules(id, rules);
  };

  return (
    <div className="p-4 bg-white shadow rounded w-64">
      <h3 className="font-bold mb-4">Data Source Rules</h3>
      {polygons.map((p) => (
        <div key={p.id} className="mb-4">
          <h4 className="font-semibold">{p.id}</h4>
          {(p.rules || [{ operator: "<", value: 0, color: "#ff0000" }]).map((rule, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <select
                value={rule.operator}
                onChange={(e) => handleRuleChange(p.id, i, "operator", e.target.value as ColorRule["operator"])}
              >
                <option value="<">{"<"}</option>
                <option value="<=">{"<="}</option>
                <option value="=">{"="}</option>
                <option value=">=">{">="}</option>
                <option value=">">{">"}</option>
              </select>
              <input
                type="number"
                value={rule.value ?? ""}
                onChange={(e) => handleRuleChange(p.id, i, "value", Number(e.target.value))}
                className="w-16"
              />
              <input
                type="color"
                value={rule.color ?? "#ff0000"}
                onChange={(e) => handleRuleChange(p.id, i, "color", e.target.value)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

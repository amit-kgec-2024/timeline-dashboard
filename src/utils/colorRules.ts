import { ColorRule } from "@/src/types/polygonTypes";

export function applyColorRules(value: number, rules: ColorRule[]): string {
  for (const rule of rules) {
    if (rule.operator === "<" && value < rule.value) return rule.color;
    if (rule.operator === "<=" && value <= rule.value) return rule.color;
    if (rule.operator === "=" && value === rule.value) return rule.color;
    if (rule.operator === ">=" && value >= rule.value) return rule.color;
    if (rule.operator === ">" && value > rule.value) return rule.color;
  }
  return "#888"; // default
}

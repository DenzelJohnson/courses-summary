export const FORMULA_SHEET_STORAGE_KEY = "courses-summary:2z03:formula-sheet:v1";

export type FormulaBlock = {
  id: string;
  kind: "heading" | "formula" | "note";
  level: 1 | 2 | 3;
  text: string;
  title?: string;
};

export const initialFormulaBlocks: FormulaBlock[] = [
  { id: "laplace-heading", kind: "heading", level: 1, text: "Laplace Transforms" },
  {
    id: "laplace-definition", kind: "formula", level: 1,
    text: "F(s) = \\mathcal{L}[f(s)] = \\int\\limits_{0}^{\\infty} f(t)e^{-st}\\,dt",
  },
];

export function parseFormulaSheet(serialized: string): FormulaBlock[] | null {
  try {
    const value = JSON.parse(serialized);
    if (value?.version !== 1 || !Array.isArray(value.blocks)) return null;
    const ids = new Set<string>();
    for (const block of value.blocks) {
      if (!block || typeof block.id !== "string" || !block.id || ids.has(block.id) ||
        !["heading", "formula", "note"].includes(block.kind) ||
        ![1, 2, 3].includes(block.level) || typeof block.text !== "string") return null;
      if (block.title !== undefined && (block.kind !== "formula" || typeof block.title !== "string")) {
        return null;
      }
      ids.add(block.id);
    }
    return value.blocks;
  } catch {
    return null;
  }
}

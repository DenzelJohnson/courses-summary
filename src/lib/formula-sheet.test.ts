import { describe, expect, it } from "vitest";
import { parseFormulaSheet, initialFormulaBlocks } from "./formula-sheet";

describe("formula sheet storage", () => {
  it("restores versioned valid content including empty sheets", () => {
    expect(parseFormulaSheet(JSON.stringify({ version: 1, blocks: initialFormulaBlocks }))).toEqual(initialFormulaBlocks);
    expect(parseFormulaSheet('{"version":1,"blocks":[]}')).toEqual([]);
  });
  it("rejects malformed, incompatible, and duplicate blocks", () => {
    for (const value of [
      "{", '{"version":2,"blocks":[]}',
      JSON.stringify({ version: 1, blocks: [{ id: "a", kind: "heading", level: 8, text: "Bad" }] }),
      JSON.stringify({ version: 1, blocks: [initialFormulaBlocks[0], initialFormulaBlocks[0]] }),
      JSON.stringify({ version: 1, blocks: [{ ...initialFormulaBlocks[1], title: 42 }] }),
    ]) expect(parseFormulaSheet(value)).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { schoolDeadlines } from "./school-deadlines";

describe("school deadlines", () => {
  it("exports assignments, tutorial dates, and labs from the course catalogs", () => {
    expect(schoolDeadlines).toContainEqual({ type: "Assignment", dueAt: "2026-12-11T04:59:00.000Z" });
    expect(schoolDeadlines).toContainEqual({ type: "Lab", dueAt: "2026-09-21T18:30:00.000Z" });
    expect(schoolDeadlines).toContainEqual({ type: "Tutorial", dueAt: "2026-12-09T04:59:00.000Z" });
    expect(new Set(schoolDeadlines.map(item => item.type))).toEqual(new Set(["Assignment", "Lab", "Tutorial"]));
  });

  it("uses Toronto end of day for a date-only assignment", () => {
    expect(schoolDeadlines).toContainEqual({ type: "Assignment", dueAt: "2026-10-07T03:59:00.000Z" });
  });
});

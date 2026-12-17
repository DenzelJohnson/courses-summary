import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FormulaSheet } from "./formula-sheet";
import { CourseContent } from "./course-content";
import { FORMULA_SHEET_STORAGE_KEY } from "@/lib/formula-sheet";

describe("FormulaSheet", () => {
  beforeEach(() => localStorage.clear());

  it("omits the captions in the normal reading and editing states", () => {
    render(<FormulaSheet />);
    expect(screen.queryByText("The essentials, arranged your way.")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    fireEvent.change(screen.getByLabelText("Heading 1"), { target: { value: "My transforms" } });
    expect(JSON.parse(localStorage.getItem(FORMULA_SHEET_STORAGE_KEY) ?? "{}").blocks[0].text)
      .toBe("My transforms");
    expect(screen.queryByText("Saved in this browser")).not.toBeInTheDocument();
  });

  it("renders the seeded heading and mathematical limits and exponent", () => {
    const { container } = render(<FormulaSheet />);
    expect(screen.getByRole("heading", { name: "Laplace Transforms" })).toBeInTheDocument();
    expect(container.querySelector("munderover")).not.toBeNull();
    expect(container.querySelector("msup")).not.toBeNull();
  });

  it("inserts nested headings and formulas, reorders, edits, deletes, and restores them", async () => {
    const view = render(<FormulaSheet />);
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    for (const label of ["+ Heading", "+ Formula", "+ Note"]) {
      expect(screen.getAllByText(label, { selector: "button" })).toHaveLength(1);
    }
    fireEvent.click(screen.getByRole("button", { name: "Add heading" }));
    fireEvent.change(screen.getByLabelText("Heading 3"), { target: { value: "Inverse transforms" } });
    fireEvent.change(screen.getByLabelText("Level 3"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Move block 3 up" }));
    expect(screen.getByRole("heading", { name: "Inverse transforms", level: 3 })).toBeInTheDocument();
    const position = screen.getByLabelText("Insert at");
    const afterHeading = screen.getByRole<HTMLOptionElement>("option", { name: "After 2. Inverse transforms" });
    fireEvent.change(position, { target: { value: afterHeading.value } });
    fireEvent.click(screen.getByRole("button", { name: "Add formula" }));
    fireEvent.change(screen.getByLabelText("Formula 3"), { target: { value: "x^{2} = 4" } });
    fireEvent.click(screen.getByRole("button", { name: "Delete block 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Undo delete" }));
    await waitFor(() => expect(localStorage.getItem(FORMULA_SHEET_STORAGE_KEY)).toContain("Inverse transforms"));
    view.unmount();
    render(<FormulaSheet />);
    expect(screen.getByRole("heading", { name: "Inverse transforms", level: 3 })).toBeInTheDocument();
    expect(document.querySelector("math")?.textContent).toContain("x");
  });

  it("inserts at the start of a sheet and can add to an empty sheet", () => {
    const view = render(<FormulaSheet />);
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    fireEvent.change(screen.getByLabelText("Insert at"), { target: { value: "start" } });
    fireEvent.click(screen.getByRole("button", { name: "Add note" }));
    expect(screen.getByLabelText("Note 1")).toHaveValue("New note");
    view.unmount();

    localStorage.setItem(FORMULA_SHEET_STORAGE_KEY, JSON.stringify({ version: 1, blocks: [] }));
    render(<FormulaSheet />);
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    fireEvent.click(screen.getByRole("button", { name: "Add heading" }));
    expect(screen.getByLabelText("Heading 1")).toHaveValue("New heading");
  });

  it("preserves a deliberately empty saved sheet on reload", () => {
    localStorage.setItem(FORMULA_SHEET_STORAGE_KEY, JSON.stringify({ version: 1, blocks: [] }));
    render(<FormulaSheet />);
    expect(screen.queryByRole("heading", { name: "Laplace Transforms" })).not.toBeInTheDocument();
    expect(screen.getByText("Your sheet is empty. Choose Edit sheet to start adding content.")).toBeInTheDocument();
  });

  it("saves an optional title directly above its equation and lets the user clear it", () => {
    localStorage.setItem(FORMULA_SHEET_STORAGE_KEY, JSON.stringify({
      version: 1,
      blocks: [{ id: "saved-equation", kind: "formula", level: 2, text: "x^2 = 4" }],
    }));

    const view = render(<FormulaSheet />);
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    const title = screen.getByLabelText("Equation title 1");
    expect(title).toHaveValue("");
    fireEvent.change(title, { target: { value: "Square equation" } });
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
    view.unmount();

    render(<FormulaSheet />);
    const caption = screen.getByText("Square equation", { selector: "figcaption" });
    expect(caption.nextElementSibling?.querySelector("math")).toHaveTextContent("x");
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    fireEvent.change(screen.getByLabelText("Equation title 1"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Done editing" }));
    expect(screen.queryByText("Square equation")).not.toBeInTheDocument();
    expect(document.querySelector("math")?.textContent).toContain("x^2 = 4");
  });

  it("keeps the other two course formula tabs blank", () => {
    const view = render(<CourseContent course="2DA4" section="formula-sheet" />);
    expect(screen.queryByRole("button", { name: "Edit sheet" })).not.toBeInTheDocument();
    view.rerender(<CourseContent course="3BB4" section="formula-sheet" />);
    expect(screen.queryByRole("button", { name: "Edit sheet" })).not.toBeInTheDocument();
    view.rerender(<CourseContent course="2Z03" section="formula-sheet" />);
    expect(screen.getByRole("heading", { name: "Laplace Transforms" })).toBeInTheDocument();
  });

  it("remains editable and reports a failed save when storage is blocked", () => {
    const failing = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    render(<FormulaSheet />);
    fireEvent.click(screen.getByRole("button", { name: "Edit sheet" }));
    fireEvent.change(screen.getByLabelText("Heading 1"), { target: { value: "My transforms" } });
    expect(screen.getByRole("status")).toHaveTextContent("Could not save");
    expect(screen.getByRole("heading", { name: "My transforms" })).toBeInTheDocument();
    failing.mockRestore();
  });
});

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import katex from "katex";
import {
  FORMULA_SHEET_STORAGE_KEY, initialFormulaBlocks, parseFormulaSheet, type FormulaBlock,
} from "@/lib/formula-sheet";

function Formula({ text, title }: { text: string; title?: string }) {
  const html = katex.renderToString(text, {
    displayMode: true, throwOnError: false, trust: false,
    output: "htmlAndMathml", maxSize: 20, maxExpand: 1000,
  });
  const caption = title?.trim();

  return (
    <figure className="formula-sheet__equation">
      {caption && <figcaption className="formula-sheet__equation-title">{caption}</figcaption>}
      <div className="formula-sheet__math" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}

export function FormulaSheet() {
  const [blocks, setBlocks] = useState<FormulaBlock[]>(initialFormulaBlocks);
  const [editing, setEditing] = useState(false);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("Saved in this browser");
  const [deleted, setDeleted] = useState<{ block: FormulaBlock; index: number } | null>(null);
  const [insertPosition, setInsertPosition] = useState("end");
  const anchorIndex = blocks.findIndex((block) => "after:" + block.id === insertPosition);
  const position = insertPosition === "start" || anchorIndex >= 0 ? insertPosition : "end";
  const insertIndex = position === "start" ? 0 : anchorIndex >= 0 ? anchorIndex + 1 : blocks.length;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FORMULA_SHEET_STORAGE_KEY);
      if (stored !== null) {
        const parsed = parseFormulaSheet(stored);
        if (parsed !== null) setBlocks(parsed);
        else setStatus("Saved data could not be read. The starting sheet is shown.");
      }
    } catch {
      setStatus("Browser storage is unavailable. Changes may not survive a refresh.");
    }
    setReady(true);
  }, []);

  function save(next: FormulaBlock[]) {
    setBlocks(next);
    try {
      localStorage.setItem(FORMULA_SHEET_STORAGE_KEY, JSON.stringify({ version: 1, blocks: next }));
      setStatus("Saved in this browser");
    } catch {
      setStatus("Could not save. Your changes are only available until you leave this page.");
    }
  }

  function update(id: string, change: Partial<FormulaBlock>) {
    save(blocks.map((block) => block.id === id ? { ...block, ...change } : block));
  }

  function insert(kind: FormulaBlock["kind"], index: number) {
    const level = blocks[index - 1]?.level ?? 1;
    const block: FormulaBlock = {
      id: crypto.randomUUID(), kind, level,
      text: kind === "heading" ? "New heading" : kind === "formula" ? "f(t) = " : "New note",
    };
    const next = [...blocks];
    next.splice(index, 0, block);
    save(next);
  }

  function move(index: number, direction: number) {
    const next = [...blocks];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    save(next);
  }

  return (
    <main className="course-content" aria-label="Course content">
      <section className="formula-sheet" aria-label="2Z03 Formula Sheet">
        <header className="formula-sheet__header">
          <div>
            <p className="formula-sheet__eyebrow">2Z03 · Your reference</p>
            <h1>Formula Sheet</h1>
            <p className="formula-sheet__description">The essentials, arranged your way.</p>
          </div>
          <button type="button" className="formula-sheet__edit" disabled={!ready}
            onClick={() => setEditing(!editing)}>{editing ? "Done editing" : "Edit sheet"}</button>
        </header>
        <p className="formula-sheet__status" role="status">{status}</p>
        {editing && (
          <div className="formula-sheet__guide">
            Use levels to nest content and arrows to move it. Formulas use LaTeX and preview as you type.
          </div>
        )}
        <div className="formula-sheet__paper">
          {editing && (
            <div className="formula-sheet__add" role="group" aria-label="Add content">
              {blocks.length > 0 && (
                <label>
                  Insert at
                  <select value={position} onChange={(event) => setInsertPosition(event.target.value)}>
                    <option value="end">End of sheet</option>
                    <option value="start">Start of sheet</option>
                    {blocks.map((block, index) => {
                      const kind = block.kind === "formula" ? "Equation" : block.kind === "heading" ? "Heading" : "Note";
                      const name = block.kind === "formula" ? block.title : block.text;
                      const label = name?.trim().replace(/\s+/g, " ") || kind;
                      const summary = label.length > 42 ? label.slice(0, 42) + "…" : label;
                      return <option key={block.id} value={"after:" + block.id}>
                        After {index + 1}. {summary}
                      </option>;
                    })}
                  </select>
                </label>
              )}
              <button type="button" aria-label="Add heading" onClick={() => insert("heading", insertIndex)}>+ Heading</button>
              <button type="button" aria-label="Add formula" onClick={() => insert("formula", insertIndex)}>+ Formula</button>
              <button type="button" aria-label="Add note" onClick={() => insert("note", insertIndex)}>+ Note</button>
            </div>
          )}
          {blocks.length === 0 && <p className="formula-sheet__empty">
            {editing ? "Add a heading, formula, or note to begin." : "Your sheet is empty. Choose Edit sheet to start adding content."}
          </p>}
          {blocks.map((block, index) => {
            const Heading = block.level === 1 ? "h2" : block.level === 2 ? "h3" : "h4";
            return (
              <div key={block.id} className={"formula-sheet__block formula-sheet__block--" + block.kind}
                style={{ "--indent": block.level - 1 } as CSSProperties}>
                {editing && (
                  <div className="formula-sheet__controls">
                    <label>Level
                      <select aria-label={"Level " + (index + 1)} value={block.level}
                        onChange={(event) => update(block.id, { level: Number(event.target.value) as FormulaBlock["level"] })}>
                        <option value="1">1 · Section</option>
                        <option value="2">2 · Subsection</option>
                        <option value="3">3 · Nested subsection</option>
                      </select>
                    </label>
                    <button type="button" disabled={index === 0} aria-label={"Move block " + (index + 1) + " up"}
                      onClick={() => move(index, -1)}>↑ Move up</button>
                    <button type="button" disabled={index === blocks.length - 1} aria-label={"Move block " + (index + 1) + " down"}
                      onClick={() => move(index, 1)}>↓ Move down</button>
                    <button type="button" aria-label={"Delete block " + (index + 1)}
                      onClick={() => { setDeleted({ block, index }); save(blocks.filter(({ id }) => id !== block.id)); }}>Delete</button>
                  </div>
                )}
                {editing && block.kind === "formula" && (
                  <label className="formula-sheet__field formula-sheet__title-field">
                    Equation title (optional)
                    <input
                      aria-label={"Equation title " + (index + 1)}
                      value={block.title ?? ""}
                      onChange={(event) => update(block.id, { title: event.target.value || undefined })}
                    />
                  </label>
                )}
                {editing && (
                  <label className="formula-sheet__field">
                    {block.kind === "formula" ? "Formula" : block.kind === "heading" ? "Heading" : "Note"}
                    {block.kind === "heading" ? (
                      <input aria-label={"Heading " + (index + 1)} value={block.text}
                        onChange={(event) => update(block.id, { text: event.target.value })} />
                    ) : (
                      <textarea aria-label={(block.kind === "formula" ? "Formula " : "Note ") + (index + 1)}
                        spellCheck={block.kind !== "formula"} rows={block.kind === "formula" ? 2 : 3} value={block.text}
                        onChange={(event) => update(block.id, { text: event.target.value })} />
                    )}
                  </label>
                )}
                {block.kind === "heading" ? <Heading>{block.text || "Untitled"}</Heading>
                  : block.kind === "formula" ? <Formula text={block.text} title={block.title} />
                  : <p className="formula-sheet__note">{block.text}</p>}
              </div>
            );
          })}
        </div>
        {deleted && <button type="button" className="formula-sheet__undo" onClick={() => {
          const next = [...blocks];
          next.splice(Math.min(deleted.index, next.length), 0, deleted.block);
          save(next);
          setDeleted(null);
        }}>Undo delete</button>}
      </section>
    </main>
  );
}

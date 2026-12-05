import { useState, type ReactNode } from "react";
import { ChevronIcon } from "./Icons";

/** A block in the answer; fades in with a staggered delay. */
export const Blk = ({ i, children }: { i: number; children: ReactNode }) => (
  <div className="blk in" style={{ animationDelay: `${(i + 1) * 160}ms` }}>
    {children}
  </div>
);

/** Collapsible "tool activity" row, like an assistant showing what it read. */
export const Tool = ({ summary, open, children }: { summary: string; open?: boolean; children: ReactNode }) => (
  <details className="tool" open={open}>
    <summary>
      {summary} <ChevronIcon />
    </summary>
    {children}
  </details>
);

export const Tags = ({ items }: { items: string[] }) => (
  <div className="tags">
    {items.map((t) => (
      <span key={t}>{t}</span>
    ))}
  </div>
);

export function CopyButton({ text, label: idle = "Copy" }: { text: string; label?: string }) {
  const [label, setLabel] = useState(idle);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
    setTimeout(() => setLabel(idle), 1600);
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      {label}
    </button>
  );
}

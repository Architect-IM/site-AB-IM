"use client";

import { useEffect, useState, type ReactNode } from "react";

type Item = { id: string; num: string; title: string };

export function MarketingStage({ items, notes }: { items: Item[]; notes: Record<string, ReactNode> }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const strip = (current: string | null, dock = false) => (
    <nav className={dock ? "marketing-nav marketing-nav-dock" : "marketing-nav"} aria-label="Три продукта">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={current === item.id ? "true" : undefined}
          onClick={() => setOpen(item.id)}
        >
          <span className="marketing-nav-num">{item.num}</span>
          <span className="marketing-nav-label">{item.title}</span>
          <span className="marketing-nav-arrow" aria-hidden="true">→</span>
        </button>
      ))}
    </nav>
  );

  return (
    <>
      {strip(null, true)}
      {open ? (
        <div className="marketing-note" role="dialog" aria-modal="true">
          <div className="marketing-note-bar">
            {strip(open)}
            <button type="button" className="marketing-note-close" aria-label="Закрыть" onClick={() => setOpen(null)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>
          <div className="marketing-note-body">{notes[open]}</div>
        </div>
      ) : null}
    </>
  );
}

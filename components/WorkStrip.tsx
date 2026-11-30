"use client";

import { useRef, useState } from "react";
import type { Work } from "@/data/site";
import { tick } from "@/lib/sound";
import { WorkCard } from "./WorkCard";

// Horizontal strip that bleeds to the right edge. Trackpads and touch scroll it
// natively; the arrows exist for mouse-wheel users so no project is out of reach.
export function WorkStrip({ works }: { works: Work[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    const start = el.scrollLeft < 4;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 4;
    if (start !== edge.start || end !== edge.end) setEdge({ start, end });
  }

  function step(dir: 1 | -1) {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    tick();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section id="work" aria-label="Selected work" className="section">
      <div className="col flex items-center justify-between">
        <h2 className="label mb-0">Selected work</h2>
        <div className="-mr-2 flex">
          <button type="button" className="icon-btn" aria-label="Previous project" disabled={edge.start} onClick={() => step(-1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" className="icon-btn" aria-label="Next project" disabled={edge.end} onClick={() => step(1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
      <div ref={ref} onScroll={onScroll} className="strip mt-3">
        {works.map((w) => (
          <WorkCard key={w.slug} work={w} />
        ))}
      </div>
    </section>
  );
}

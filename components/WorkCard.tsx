"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import type { Work } from "@/data/site";
import { tick } from "@/lib/sound";
import { Placeholder } from "./Placeholder";

// One click opens the case study. Art first, then name and result below, and
// nothing is hidden behind hover.
export function WorkCard({ work }: { work: Work }) {
  return (
    <Link href={`/work/${work.slug}`} onClick={tick} className="work-card">
      <ViewTransition name={`work-${work.slug}`} share="morph" default="none">
        <Placeholder work={work} className="work-card-art aspect-[16/10]" />
      </ViewTransition>
      <p className="mt-3 text-[0.9375rem] leading-snug">
        <span className="work-card-name font-medium">{work.name}</span>{" "}
        <span className="muted">{work.result}</span>
      </p>
    </Link>
  );
}

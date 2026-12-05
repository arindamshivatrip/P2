"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ResearchMapEntry, ResearchMapTheme } from "@/types/project";
import { cn } from "@/lib/utils";

const evidenceLabel = {
  direct: "Adults with ADHD",
  transfer: "Other people or settings"
} as const;

const ease = [0.22, 0.61, 0.36, 1] as const;

// Scroll-driven: each finding slides in from one side of a central spine and the
// Daybook feature it led to answers from the other, alternating down the page.
export function ResearchMap({ themes }: { themes: ResearchMapTheme[] }) {
  let row = 0;

  return (
    <div className="relative mt-8">
      {/* The spine: left edge on phones, centre on wider screens. */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[0.4375rem] top-0 w-[2px] rounded-full bg-accent/35 md:left-1/2 md:-translate-x-1/2"
      />

      {themes.map((theme) => (
        <div key={theme.theme} className="relative">
          <div className="relative z-10 flex py-6 md:justify-center">
            <p className="ml-7 rounded-full bg-accent px-3 py-1 font-body text-label uppercase text-foreground md:ml-0">
              {theme.theme}
            </p>
          </div>
          <ol className="space-y-8 pb-4 md:space-y-12">
            {theme.entries.map((entry) => {
              const side = row % 2 === 0 ? "left" : "right";
              row += 1;
              return <ResearchRow key={entry.source + entry.feature} entry={entry} side={side} />;
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function ResearchRow({ entry, side }: { entry: ResearchMapEntry; side: "left" | "right" }) {
  const reduced = useReducedMotion();
  const fromFinding = side === "left" ? -48 : 48;
  const viewport = { once: true, amount: 0.55 } as const;

  const finding = (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: fromFinding }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewport}
      transition={{ duration: reduced ? 0.15 : 0.5, ease }}
      className="rounded-[0.85rem] border border-border/70 bg-background p-4"
    >
      <p className="font-body text-label uppercase text-text-muted">The research</p>
      <p className="mt-1.5 font-body text-base leading-relaxed text-foreground">{entry.finding}</p>
      <p className="mt-2 font-body text-caption text-text-muted">
        {entry.source} ·{" "}
        <span className={entry.evidence === "direct" ? "text-accent-strong" : undefined}>
          {evidenceLabel[entry.evidence]}
        </span>
      </p>
    </motion.div>
  );

  const feature = (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -fromFinding }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewport}
      transition={{ duration: reduced ? 0.15 : 0.5, delay: reduced ? 0 : 0.35, ease }}
      className={cn(
        "rounded-[0.85rem] border-2 p-4",
        entry.status === "built" ? "border-accent bg-accent/15" : "border-dashed border-accent/70 bg-accent/5"
      )}
    >
      <p className="font-body text-label uppercase text-accent-strong">
        {entry.status === "built" ? "In Daybook" : "Planned"}
      </p>
      <p className="mt-1.5 font-body text-base leading-relaxed text-foreground">{entry.feature}</p>
    </motion.div>
  );

  return (
    <li className="relative grid grid-cols-1 gap-3 pl-7 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] md:items-center md:gap-0 md:pl-0">
      {/* Dot on the spine fills in as the row arrives. */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0.4, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={viewport}
        transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : 0.2 }}
        className="absolute left-0 top-5 z-10 h-4 w-4 rounded-full border-2 border-background bg-accent md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
      />

      {/* On wide screens the finding alternates sides; the feature takes the other. */}
      <div className={cn(side === "left" ? "md:col-start-1" : "md:col-start-3 md:row-start-1")}>{finding}</div>

      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : 0.2, ease }}
        className={cn(
          "hidden h-[2px] bg-accent md:col-start-2 md:row-start-1 md:block",
          side === "left" ? "origin-left" : "origin-right"
        )}
      />

      <div className={cn(side === "left" ? "md:col-start-3 md:row-start-1" : "md:col-start-1 md:row-start-1")}>
        {feature}
      </div>
    </li>
  );
}

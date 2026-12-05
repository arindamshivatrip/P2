"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ResearchMapTheme } from "@/types/project";
import { cn } from "@/lib/utils";

const evidenceLabel = {
  direct: "Adults with ADHD",
  transfer: "Other people or settings"
} as const;

// Findings on the left; tapping one reveals the Daybook feature it turned into.
export function ResearchMap({ themes }: { themes: ResearchMapTheme[] }) {
  const reduced = useReducedMotion();
  const keys = themes.flatMap((theme) => theme.entries.map((_, index) => `${theme.theme}-${index}`));
  const [open, setOpen] = useState<Set<string>>(new Set());
  const allOpen = open.size === keys.length;

  const toggle = (key: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border/60 pb-3">
        <p className="font-body text-caption text-text-muted">
          Tap a finding to see what it became. {open.size} of {keys.length} shown.
        </p>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(keys))}
          className="font-body text-caption text-foreground underline decoration-accent/70 underline-offset-[3px] transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          {allOpen ? "Hide all" : "Show all"}
        </button>
      </div>

      {themes.map((theme) => (
        <div key={theme.theme} className="mt-7">
          <p className="font-body text-label uppercase text-text-muted">{theme.theme}</p>
          <ul className="mt-2">
            {theme.entries.map((entry, index) => {
              const key = `${theme.theme}-${index}`;
              const isOpen = open.has(key);
              return (
                <li key={key} className="border-t border-border/45 first:border-t-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(key)}
                    className="group grid w-full grid-cols-1 gap-x-6 gap-y-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:items-start"
                  >
                    <span className="block">
                      <span className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-[0.45rem] inline-block h-2 w-2 shrink-0 rounded-full border border-accent transition-colors",
                            isOpen ? "bg-accent" : "bg-transparent group-hover:bg-accent/40"
                          )}
                        />
                        <span className="font-body text-base leading-relaxed text-foreground">{entry.finding}</span>
                      </span>
                      <span className="mt-1 block pl-5 font-body text-caption text-text-muted">
                        {entry.source} · {evidenceLabel[entry.evidence]}
                      </span>
                    </span>

                    <span aria-hidden="true" className="hidden h-full items-start pt-[0.7rem] md:flex">
                      <motion.span
                        className="block h-px w-full origin-left bg-accent"
                        initial={false}
                        animate={{ scaleX: isOpen ? 1 : 0 }}
                        transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                      />
                    </span>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.span
                          key="feature"
                          className="block overflow-hidden pl-5 md:pl-0"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0, x: -8 }}
                          animate={reduced ? { opacity: 1 } : { opacity: 1, height: "auto", x: 0 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0, x: -8 }}
                          transition={{ duration: reduced ? 0.1 : 0.3, delay: reduced ? 0 : 0.12, ease: [0.22, 0.61, 0.36, 1] }}
                        >
                          <span className="block font-body text-label uppercase text-accent-strong">
                            {entry.status === "built" ? "In Daybook" : "Planned"}
                          </span>
                          <span className="mt-1 block font-body text-base leading-relaxed text-text-secondary">
                            {entry.feature}
                          </span>
                        </motion.span>
                      ) : (
                        <span key="placeholder" className="hidden md:block" />
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

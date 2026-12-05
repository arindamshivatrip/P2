"use client";

import { Fragment, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { SystemMap as SystemMapData } from "@/types/project";
import { cn } from "@/lib/utils";

// A tiered diagram of the parts of a system. Selecting a part shows what it holds,
// what it can do and what it is not allowed to do.
export function SystemMap({ map }: { map: SystemMapData }) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(map.defaultNode);
  const nodes = map.tiers.flatMap((tier) => tier.nodes);
  const active = nodes.find((node) => node.id === selected) ?? nodes[0];

  return (
    <div className="mt-6 rounded-[0.95rem] border border-border/60 bg-surface/40 p-4 md:p-6">
      {map.tiers.map((tier, tierIndex) => (
        <Fragment key={tier.label}>
          <div>
            <p className="font-body text-label uppercase text-text-muted">{tier.label}</p>
            <div
              className={cn(
                "mt-2 grid gap-2",
                tier.nodes.length === 1 && "grid-cols-1",
                tier.nodes.length === 2 && "grid-cols-2",
                tier.nodes.length >= 3 && "grid-cols-1 sm:grid-cols-3"
              )}
            >
              {tier.nodes.map((node) => {
                const isActive = node.id === active.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelected(node.id)}
                    className={cn(
                      "rounded-[0.7rem] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                      isActive
                        ? "border-accent bg-background"
                        : "border-border/70 bg-background/60 hover:border-accent/50"
                    )}
                  >
                    <span className="block font-body text-base text-foreground">{node.label}</span>
                    <span className="mt-0.5 block font-body text-caption leading-snug text-text-muted">{node.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {tier.linkToNext ? (
            <div className="flex items-stretch gap-3 py-2 pl-4" aria-hidden="false">
              <span aria-hidden="true" className="w-px shrink-0 bg-border" />
              <p className="py-1 font-body text-caption italic leading-snug text-text-muted">{tier.linkToNext}</p>
            </div>
          ) : tierIndex < map.tiers.length - 1 ? (
            <div className="h-4" />
          ) : null}
        </Fragment>
      ))}

      <div className="mt-5 border-t border-border/60 pt-4" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0.1 : 0.22 }}
          >
            <p className="font-display text-xl tracking-tight">{active.label}</p>
            {active.holds ? (
              <p className="mt-2 font-body text-base leading-relaxed text-text-secondary">
                <span className="text-foreground">Holds: </span>
                {active.holds}
              </p>
            ) : null}
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <p className="font-body text-label uppercase text-text-muted">Can</p>
                <ul className="mt-1.5 space-y-1.5">
                  {active.can.map((item) => (
                    <li key={item} className="font-body text-base leading-relaxed text-text-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {active.cannot?.length ? (
                <div>
                  <p className="font-body text-label uppercase text-text-muted">Can&apos;t</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {active.cannot.map((item) => (
                      <li key={item} className="font-body text-base leading-relaxed text-text-secondary">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

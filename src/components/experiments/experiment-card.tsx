import Link from "next/link";
import { cn } from "@/lib/utils";

export type LabItem = {
  id: string;
  href: string;
  title: string;
  oneLiner: string;
  metaLine: string;
  statusLabel: string;
  tech: string[];
  cover?: string;
};

// Paper tints — cream, warm manila, cool blue-gray. More color than /work, still ours.
const paperTints = ["bg-background", "bg-[#eee5d3]", "bg-[#e4e9ed]"];

type ExperimentCardProps = {
  item: LabItem;
  tint?: number;
  featured?: boolean;
  onLinkFocus?: () => void;
  className?: string;
};

export function ExperimentCard({
  item,
  tint = 0,
  featured = false,
  onLinkFocus,
  className
}: ExperimentCardProps) {
  return (
    <article
      className={cn(
        "rounded-[0.85rem] border border-border/60 p-4",
        featured && "shadow-card",
        paperTints[tint % paperTints.length],
        className
      )}
    >
      <p className="font-body text-xs text-text-secondary">
        {item.metaLine} · {item.statusLabel}
      </p>

      {featured && item.cover ? (
        <div
          className="mt-3 aspect-[16/9] overflow-hidden rounded-[0.6rem] bg-cover bg-center"
          style={{ backgroundImage: `url(${item.cover})` }}
          aria-hidden="true"
        />
      ) : null}

      <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight">
        <Link
          href={item.href}
          draggable={false}
          className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-strong hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          onFocus={onLinkFocus}
        >
          {item.title}
        </Link>
      </h3>

      <p className="mt-2 font-body text-sm leading-relaxed text-text-secondary">{item.oneLiner}</p>

      {item.tech.length ? (
        <p className="mt-3 font-body text-xs text-text-secondary">
          {item.tech.join(" · ")}
        </p>
      ) : null}
    </article>
  );
}

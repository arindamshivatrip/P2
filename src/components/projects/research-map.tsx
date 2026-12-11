import type { ResearchMapTheme } from "@/types/project";

// A plain list of insights: each one names the feature, then shows the research
// and how Daybook uses it side by side.
export function ResearchMap({ themes }: { themes: ResearchMapTheme[] }) {
  return (
    <div className="mt-2">
      {themes.map((theme) => (
        <div key={theme.theme} className="mt-8">
          <h3 className="font-display text-xl tracking-tight">{theme.theme}</h3>
          <ul className="mt-3">
            {theme.entries.map((entry) => (
              <li key={entry.feature} className="border-t border-border/50 py-5">
                <p className="font-body text-base font-medium text-foreground">
                  {entry.label}
                  {entry.status === "planned" ? <span className="font-normal text-text-muted"> (planned)</span> : null}
                </p>
                <div className="mt-2 grid gap-3 md:grid-cols-2 md:gap-8">
                  <div>
                    <p className="font-body text-caption text-text-muted">The research</p>
                    <p className="mt-0.5 font-body text-base leading-relaxed text-text-secondary">{entry.finding}</p>
                  </div>
                  <div>
                    <p className="font-body text-caption font-medium text-foreground">In Daybook</p>
                    <p className="mt-0.5 font-body text-base leading-relaxed text-text-secondary">{entry.feature}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

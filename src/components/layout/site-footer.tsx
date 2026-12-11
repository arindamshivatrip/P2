import Link from "next/link";
import { Container } from "@/components/layout/container";
import { VisitorCounter } from "@/components/layout/visitor-counter";
import { footerContent } from "@/data/home";
import { AGENT_API_DOCS_PATH } from "@/lib/agent/search-discovery";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 py-12">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <VisitorCounter />

          <div className="md:text-right">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-2 font-body text-sm text-text-secondary md:justify-end"
            >
              <a
                href="https://www.linkedin.com/in/arindamtrip/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a href="mailto:aritrip@umd.edu" className="hover:text-foreground">
                Email
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/arindamshivatrip"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <Link href="/cv" className="hover:text-foreground">
                CV
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <span aria-hidden="true">·</span>
              <Link href={AGENT_API_DOCS_PATH} className="hover:text-foreground">
                API &amp; MCP
              </Link>
            </nav>
            <p className="mt-2 font-body text-caption text-text-muted">{footerContent.availability}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

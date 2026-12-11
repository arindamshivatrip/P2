import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portfolio privacy",
  description: "How this portfolio handles questions, public notes, drawings and visitor information.",
  path: "/privacy"
});

const linkStyle = "text-foreground underline decoration-accent underline-offset-4 hover:decoration-foreground";

export default function PortfolioPrivacyPage() {
  return (
    <Section spacing="compact">
      <Container size="narrow" className="max-w-3xl">
        <DisplayHeading as="h1" className="text-display-md">Portfolio privacy</DisplayHeading>
        <p className="mt-4 text-body-lg text-text-secondary">
          Questions you send to Ask Ari go to an AI service. Notes and drawings you post to
          Messages are public. Please keep sensitive details out of both.
        </p>

        <div className="mt-10 space-y-9 text-body text-text-secondary [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:tracking-tight [&_h2]:text-foreground [&_p+p]:mt-3 [&_section]:scroll-mt-24">
          <section id="ask-ari">
            <h2>Ask Ari</h2>
            <p>
              When you ask a question, the site sends your message, recent conversation and
              current page information to Google or Anthropic to generate a reply. If you ask
              about selected text, that text goes with your question. If one provider fails,
              the other may receive the same request.
            </p>
            <p>
              This tab keeps a copy of the conversation in session storage so you can reload
              the page. Choose “Start a new chat” to clear that copy. The portfolio does not
              keep a separate chat history on its server. Clearing the tab’s copy does not
              delete data a provider may retain.
            </p>
          </section>

          <section id="messages">
            <h2>Messages</h2>
            <p>
              When you submit a post, Google or Anthropic may review the text, optional name
              and drawing before publication. Anyone can see or copy an approved post.
              Leave the name blank to appear as “anonymous.”
            </p>
            <p>
              The wall stores the latest 200 visitor posts in Upstash Redis. Older posts
              roll off as new ones arrive. Hiding a post removes it from public view and
              deletes its stored drawing. The text can remain in the list until it rolls off.
              Copies already saved by visitors may still exist.
            </p>
          </section>

          <section>
            <h2>Visits and site services</h2>
            <p>
              The visitor counter saves a random ID in your browser’s local storage and
              sends it while the page is visible. Upstash Redis stores IDs to count returning
              browsers only once and estimate how many people are online. The list of previously
              seen IDs has no automatic expiry. Clearing site data removes your browser’s copy.
            </p>
            <p>
              Vercel hosts the site and provides traffic analytics. The site uses IP addresses
              with Upstash to limit requests and prevent abuse. Playing an embedded YouTube video
              connects your browser to YouTube. These services apply their own retention policies.
            </p>
          </section>

          <section>
            <h2>Questions and removal requests</h2>
            <p>
              Email me at <a className={linkStyle} href="mailto:aritrip@umd.edu">aritrip@umd.edu</a>.
              To request removal of a post, include a few words from it or describe the drawing
              so I can find it.
            </p>
            <p>
              For the browser extension, see the{" "}
              <Link href="/privacy-policy" className={linkStyle}>SnaPT privacy policy</Link>.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}

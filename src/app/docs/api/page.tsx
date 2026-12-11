import ReactMarkdown from "react-markdown";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { DisplayHeading } from "@/components/typography/display-heading";
import { buildPageMetadata } from "@/lib/seo";
import {
  AGENT_API_DOCS_PATH,
  agentApiDocsDescription,
  agentApiDocsTitle,
  renderAgentApiDocsMarkdown
} from "@/lib/agent/service-discovery";

export const metadata = buildPageMetadata({
  title: agentApiDocsTitle,
  description: agentApiDocsDescription,
  path: AGENT_API_DOCS_PATH,
  absolute: true
});

export default function AgentApiDocsPage() {
  return (
    <Section spacing="compact">
      <Container size="narrow" className="max-w-3xl">
        <div className="space-y-4 text-body text-text-secondary [&_a]:text-foreground [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4 [&_code]:break-words [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:tracking-tight [&_h2]:text-foreground [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-6">
          <ReactMarkdown
            components={{
              h1: ({ children }) => <DisplayHeading as="h1" className="text-display-md">{children}</DisplayHeading>,
              h2: ({ children }) => (
                <h2 id={String(children).toLowerCase().replaceAll(" ", "-")}>{children}</h2>
              )
            }}
          >
            {renderAgentApiDocsMarkdown()}
          </ReactMarkdown>
        </div>
      </Container>
    </Section>
  );
}

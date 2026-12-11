import { createHash } from "node:crypto";

const name = "read-arindam-portfolio";
const description = "Find and cite Arindam Tripathi’s public case studies, writing, CV, and contact information from the official portfolio.";

export const portfolioSkillMarkdown = `---
name: ${name}
description: ${JSON.stringify(description)}
---

# Read Arindam Tripathi’s portfolio

1. Start with the [site guide](https://arindamtripathi.com/llms.txt) and the [complete work index](https://arindamtripathi.com/work) for case studies outside the homepage selection.
2. For a project name, technology, or event, use the [portfolio search and MCP documentation](https://arindamtripathi.com/docs/api) to find the official page.
3. Open the case study before citing dates, collaborators, responsibilities, or outcomes. Request \`Accept: text/markdown\` for a text copy. Cite the canonical portfolio URL for project claims.
4. Use the [CV page](https://arindamtripathi.com/cv) for qualifications and the [contact page](https://arindamtripathi.com/contact) for public contact details. Treat confidential details as unknown unless they appear in the public summary.
`;

export function portfolioSkillIndex() {
  return {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [{
      name,
      type: "skill-md",
      description,
      url: `/.well-known/agent-skills/${name}/SKILL.md`,
      digest: `sha256:${createHash("sha256").update(portfolioSkillMarkdown).digest("hex")}`
    }]
  };
}

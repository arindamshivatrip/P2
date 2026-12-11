import { z } from "zod";
import { getVisibleProjects } from "@/data/projects";
import { navItems } from "@/data/site";
import { getWritingHref, writingEntries } from "@/data/writing";
import { MAX_ASSISTANT_CHARS, MAX_HISTORY_CHARS, MAX_HISTORY_MESSAGES, MAX_USER_CHARS } from "./chat-history";

// The page is part of the system prompt. Never copy the browser's title or an
// arbitrary path into it. Unknown pages (including the 404) have no context.
const pages = new Map<string, string>(navItems.map(({ href, label }) => [href, label]));
for (const project of getVisibleProjects()) pages.set(`/${project.section}/${project.slug}`, project.title);
for (const entry of writingEntries) pages.set(getWritingHref(entry.slug), entry.title);
pages.set("/privacy", "Portfolio privacy");
pages.set("/privacy-policy", "SnaPT Privacy Policy");

const pageContext = z.strictObject({
  path: z.string().max(512).regex(/^\/(?!\/)[^\s?#]*$/),
  title: z.string().max(256).optional()
}).transform(({ path }) => {
  const title = pages.get(path);
  return title ? { path, title } : undefined;
});

const turn = z.strictObject({
  id: z.string().max(128).optional(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(z.strictObject({ type: z.literal("text"), text: z.string() })).min(1).max(16)
}).transform(({ role, parts }) => ({ role, content: parts.map((part) => part.text).join("") }))
  .pipe(z.discriminatedUnion("role", [
    z.object({ role: z.literal("user"), content: z.string().max(MAX_USER_CHARS).trim().min(1) }),
    z.object({ role: z.literal("assistant"), content: z.string().max(MAX_ASSISTANT_CHARS).trim().min(1) })
  ]));

export const chatRequest = z.strictObject({
  messages: z.array(turn).min(1).max(MAX_HISTORY_MESSAGES),
  pageContext: pageContext.optional()
}).refine(({ messages }) => messages.at(-1)?.role === "user")
  .superRefine(({ messages }, ctx) => {
    if (messages.reduce((total, turn) => total + turn.content.length, 0) > MAX_HISTORY_CHARS) {
      ctx.addIssue({ code: "too_big", origin: "string", maximum: MAX_HISTORY_CHARS, inclusive: true });
    }
  });

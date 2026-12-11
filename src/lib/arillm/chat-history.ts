import type { UIMessage } from "ai";

export const MAX_HISTORY_MESSAGES = 12;
export const MAX_HISTORY_CHARS = 12_000;
export const MAX_USER_CHARS = 1_000;
export const MAX_ASSISTANT_CHARS = 4_000;

// Leave the full conversation in the panel. Send only the recent text, without
// SDK step markers, provider metadata or interrupted, empty assistant turns.
export function recentChatMessages(messages: UIMessage[]) {
  const recent = [];
  let remaining = MAX_HISTORY_CHARS;
  for (let i = messages.length - 1; i >= 0 && recent.length < MAX_HISTORY_MESSAGES; i--) {
    const { role, parts } = messages[i];
    if (role !== "assistant" && role !== "user") continue;
    const text = parts.filter((part) => part.type === "text").map((part) => part.text).join("");
    if (!text.trim()) continue;
    if (text.length > remaining) break;
    recent.push({ role, parts: [{ type: "text", text }] });
    remaining -= text.length;
  }
  return recent.reverse();
}

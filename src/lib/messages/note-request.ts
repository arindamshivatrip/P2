import { z } from "zod";
import { messageLimits, stickyColors } from "@/data/messages";

// Stickies keep their line breaks, up to this many, so nobody can stretch a
// card with a column of blank lines.
const MAX_LINE_BREAKS = 6;

function clean(value: string, multiline = false): string {
  let trimmed: string;
  if (multiline) {
    const lines = value
      .replace(/\r\n?/g, "\n")
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
      .split("\n");
    trimmed =
      lines.length > MAX_LINE_BREAKS + 1
        ? [...lines.slice(0, MAX_LINE_BREAKS), lines.slice(MAX_LINE_BREAKS).join(" ").replace(/ {2,}/g, " ").trim()].join("\n")
        : lines.join("\n");
  } else {
    trimmed = value.replace(/\s+/g, " ").trim();
  }
  return trimmed;
}

function isDrawing(image: string) {
  const match = /^data:image\/(png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(image);
  if (!match || match[2].length % 4 !== 0) return false;
  const bytes = Buffer.from(match[2], "base64");
  if (match[1] === "png") return bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"));
  return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
}

const shared = {
  name: z.string().max(messageLimits.name).default("").transform((name) => clean(name)),
  color: z.enum(stickyColors).default("butter")
};

export const noteRequest = z.discriminatedUnion("kind", [
  z.strictObject({
    ...shared,
    kind: z.literal("sticky"),
    text: z.string().max(messageLimits.stickyText).transform((text) => clean(text, true)).pipe(z.string().min(1))
  }),
  z.strictObject({
    ...shared,
    kind: z.literal("polaroid"),
    text: z.string().max(messageLimits.caption).default("").transform((text) => clean(text)),
    image: z.string().max(messageLimits.imageChars).refine(isDrawing)
  })
]);

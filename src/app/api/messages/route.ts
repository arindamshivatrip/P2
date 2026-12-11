import { z } from "zod";
import { readJson } from "@/lib/read-json";
import { noteRequest } from "@/lib/messages/note-request";
import { Ratelimit } from "@upstash/ratelimit";
import { revalidatePath } from "next/cache";
import { messageLimits, type MessageNote } from "@/data/messages";
import { getClientIp } from "@/lib/arillm/rate-limit";
import { aiCheck, quickCheck } from "@/lib/messages/moderation";
import { addNote, getMessagesRedis, hideNote, noteImageUrl } from "@/lib/messages/store";

export const runtime = "nodejs";
export const maxDuration = 20;

const PER_IP_PER_HOUR = 3;
const GLOBAL_PER_DAY = 100;

type Limiters = { perIp: Ratelimit; global: Ratelimit };
let limiters: Limiters | null | undefined;

function getLimiters(): Limiters | null {
  if (limiters !== undefined) return limiters;
  const redis = getMessagesRedis();
  limiters = redis
    ? {
        perIp: new Ratelimit({
          redis,
          prefix: "messages:ip",
          limiter: Ratelimit.slidingWindow(PER_IP_PER_HOUR, "1 h")
        }),
        global: new Ratelimit({
          redis,
          prefix: "messages:global",
          limiter: Ratelimit.fixedWindow(GLOBAL_PER_DAY, "1 d")
        })
      }
    : null;
  return limiters;
}

function reject(status: number, error: string) {
  return Response.json({ error }, { status });
}

// Fails closed in production: without the limits, posting stays off.
async function checkLimits(ip: string): Promise<string | null> {
  const active = getLimiters();
  if (!active) {
    return process.env.NODE_ENV === "production" ? "The wall is closed for a bit. Try later?" : null;
  }
  try {
    if (!(await active.perIp.limit(ip)).success) {
      return "That's a few notes this hour already. Come back in a bit?";
    }
    if (!(await active.global.limit("all")).success) {
      return "The wall is full for today. Come back tomorrow?";
    }
    return null;
  } catch (error) {
    console.error("[messages] rate limit check failed", error);
    return "The wall is closed for a bit. Try later?";
  }
}

export async function POST(req: Request) {
  const body = await readJson(req, messageLimits.imageChars + 2048, noteRequest);
  if (body instanceof Response) return body;
  const { kind, text, name, color } = body;
  const image = body.kind === "polaroid" ? body.image : undefined;

  const quick = quickCheck([text, name]);
  if (!quick.ok) return reject(422, quick.reason);

  const limited = await checkLimits(getClientIp(req));
  if (limited) return reject(429, limited);

  const moderation = await aiCheck([text, name && `Signed: ${name}`].filter(Boolean).join("\n"), image);
  if (!moderation.ok) return reject(422, moderation.reason);

  const id = crypto.randomUUID();
  const note: MessageNote = {
    id,
    kind,
    text,
    name: name || "anonymous",
    color,
    image: image ? noteImageUrl(id) : undefined,
    createdAt: Date.now()
  };

  try {
    await addNote(note, image);
  } catch (error) {
    console.error("[messages] failed to save note", error);
    return reject(503, "Couldn't pin that up just now. Try again in a minute.");
  }

  revalidatePath("/messages");
  return Response.json({ note });
}

// Admin removal: DELETE with `Authorization: Bearer <MESSAGES_ADMIN_TOKEN>` and
// a JSON body of { "id": "<note id>" }. Without the env var this route is off.
export async function DELETE(req: Request) {
  const token = process.env.MESSAGES_ADMIN_TOKEN;
  if (!token || req.headers.get("authorization") !== `Bearer ${token}`) {
    return reject(404, "Not found.");
  }

  const body = await readJson(req, 1024, z.strictObject({ id: z.string().min(1).max(128) }));
  if (body instanceof Response) return body;
  const { id } = body;

  await hideNote(id);
  revalidatePath("/messages");
  return Response.json({ hidden: id });
}

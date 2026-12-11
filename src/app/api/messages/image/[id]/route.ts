import { getNoteImage } from "@/lib/messages/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// A moderation decision can change between any two requests for the same URL.
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return new Response("Not found.", { status: 404, headers });

  let dataUrl: string | null;
  try {
    dataUrl = await getNoteImage(id);
  } catch (error) {
    console.error("[messages] failed to read drawing", error);
    return new Response("Unavailable.", { status: 503, headers });
  }

  const match = dataUrl && /^data:(image\/(?:png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) return new Response("Not found.", { status: 404, headers });

  return new Response(Buffer.from(match[2], "base64"), {
    headers: { ...headers, "Content-Type": match[1] }
  });
}

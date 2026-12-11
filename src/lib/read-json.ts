import type { z } from "zod";

// Content-Length can be missing or inaccurate. Bound the stream itself before
// decoding or parsing anything, including chunked requests.
export async function readJson<T>(req: Request, limit: number, schema: z.ZodType<T>) {
  const invalid = () => Response.json({ error: "Invalid request." }, { status: 400 });
  const tooLarge = () => Response.json({ error: "Request too large." }, { status: 413 });
  if (Number(req.headers.get("content-length")) > limit) return tooLarge();
  if (!req.body) return invalid();

  const reader = req.body.getReader();
  const bytes = new Uint8Array(limit);
  let size = 0;
  let value: unknown;
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      if (size + chunk.length > limit) {
        void reader.cancel().catch(() => {});
        return tooLarge();
      }
      bytes.set(chunk, size);
      size += chunk.length;
    }
    value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
  } catch {
    return invalid();
  } finally {
    reader.releaseLock();
  }

  const result = schema.safeParse(value);
  if (result.success) return result.data;
  return result.error.issues.some((issue) => issue.code === "too_big") ? tooLarge() : invalid();
}

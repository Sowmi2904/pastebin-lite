import { kv } from "@/lib/kv";
import crypto from "crypto";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.content || typeof body.content !== "string" || body.content.trim() === "")
    return Response.json({ error: "content required" }, { status: 400 });

  if (body.ttl_seconds !== undefined && (!Number.isInteger(body.ttl_seconds) || body.ttl_seconds < 1))
    return Response.json({ error: "ttl_seconds must be >= 1" }, { status: 400 });

  if (body.max_views !== undefined && (!Number.isInteger(body.max_views) || body.max_views < 1))
    return Response.json({ error: "max_views must be >= 1" }, { status: 400 });

  const id = crypto.randomUUID();
  const expiresAt = body.ttl_seconds ? Date.now() + body.ttl_seconds * 1000 : null;

  const data = {
    content: body.content,
    max_views: body.max_views ?? null,
    remaining_views: body.max_views ?? null,
    expires_at: expiresAt,
  };

  await kv.set(`paste:${id}`, data);
  if (body.ttl_seconds) await kv.expire(`paste:${id}`, body.ttl_seconds);

  const base = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";
  return Response.json({ id, url: `${base}/p/${id}` });
}

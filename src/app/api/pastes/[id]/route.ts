import { kv } from "@/lib/kv";

export async function GET(req: Request, { params }: any) {
  const id = params.id;
  const nowHeader = req.headers.get("x-test-now-ms");
  const now = process.env.TEST_MODE === "1" && nowHeader ? Number(nowHeader) : Date.now();

  const data: any = await kv.get(`paste:${id}`);
  if (!data) return Response.json({ error: "not found" }, { status: 404 });

  if (data.expires_at && now > data.expires_at)
    return Response.json({ error: "expired" }, { status: 404 });

  if (data.remaining_views !== null) {
    if (data.remaining_views < 1)
      return Response.json({ error: "view limit" }, { status: 404 });

    data.remaining_views -= 1;
    await kv.set(`paste:${id}`, data);
  }

  return Response.json({
    content: data.content,
    remaining_views: data.remaining_views,
    expires_at: data.expires_at ? new Date(data.expires_at).toISOString() : null,
  });
}

import { kv } from "@/lib/kv";

type Paste = {
  content: string;
  max_views: number | null;
  remaining_views: number | null;
  expires_at: number | null;
};

export default async function PastePage({ params }: { params: { id: string } }) {
  const data = (await kv.get(`paste:${params.id}`)) as Paste | null;

  if (!data) return <h1>404 Paste not found</h1>;

  if (data.expires_at && Date.now() > data.expires_at) return <h1>Paste expired</h1>;
  if (data.remaining_views !== null && data.remaining_views < 1) return <h1>View limit reached</h1>;

  return (
    <pre style={{ whiteSpace: "pre-wrap" }}>
      {data.content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
    </pre>
  );
}

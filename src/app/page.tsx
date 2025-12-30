"use client";
import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTTL] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [url, setUrl] = useState("");

  async function createPaste() {
    const res = await fetch("/api/pastes", {
      method: "POST",
      body: JSON.stringify({
        content,
        ttl_seconds: ttl ? Number(ttl) : undefined,
        max_views: maxViews ? Number(maxViews) : undefined,
      }),
      headers: { "Content-Type": "application/json" },
    });
    const j = await res.json();
    setUrl(j.url);
  }

  return (
    <div style={{ padding: 50 }}>
      <h2>Create a Paste</h2>
      <textarea rows={6} style={{ width: "100%" }} value={content} onChange={(e) => setContent(e.target.value)} />
      <br />
      TTL (seconds): <input value={ttl} onChange={(e) => setTTL(e.target.value)} />
      <br />
      Max Views: <input value={maxViews} onChange={(e) => setMaxViews(e.target.value)} />
      <br /><br />
      <button onClick={createPaste}>Create</button>
      {url && <p>Paste URL: <a href={url}>{url}</a></p>}
    </div>
  );
}

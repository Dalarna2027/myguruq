// MyGuruQ – korta delningslänkar. Sparar delad visdom och ger tillbaka ett kort id.
import { getStore } from "@netlify/blobs";

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });
const clip = (v, n) => String(v || "").slice(0, n);

export default async (req) => {
  const store = getStore("shares");
  const url = new URL(req.url);
  try {
    if (req.method === "GET") {
      const id = (url.searchParams.get("id") || "").replace(/[^a-zA-Z0-9]/g, "").slice(0, 16);
      if (!id) return json({ error: "id" }, 400);
      const data = await store.get(id, { type: "json" });
      return data ? json(data) : json({ error: "not_found" }, 404);
    }
    if (req.method === "POST") {
      const b = await req.json();
      const data = { q: clip(b.q, 400), a: clip(b.a, 600), w: clip(b.w, 80), m: clip(b.m, 400), f: clip(b.f, 30), t: clip(b.t, 30), l: ["sv", "en", "es"].includes(b.l) ? b.l : "sv", ts: Date.now() };
      if (!data.a) return json({ error: "empty" }, 400);
      const abc = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let id = "";
      for (let i = 0; i < 8; i++) id += abc[Math.floor(Math.random() * abc.length)];
      await store.setJSON(id, data);
      return json({ id });
    }
    return json({ error: "method" }, 405);
  } catch (e) {
    console.error(e);
    return json({ error: "server" }, 500);
  }
};

export const config = { path: "/api/share" };

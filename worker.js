// Weihnachtsmarkt TV – Cloudflare Worker image relay
// Create a KV namespace named IMAGES and bind it to this Worker.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};
const MAX_BYTES = 24 * 1024 * 1024;
function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { ...cors, ...headers } });
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname;
    if (req.method === "OPTIONS") return response(null, 204);

    if (path === "/images" && req.method === "GET") {
      const items = [];
      let cursor;
      do {
        const page = await env.IMAGES.list({ cursor, limit: 100 });
        for (const key of page.keys) {
          const meta = key.metadata || {};
          items.push({ id: key.name, name: meta.name || key.name, uploaded: meta.uploaded || 0 });
        }
        cursor = page.cursor;
      } while (cursor);
      items.sort((a, b) => a.uploaded - b.uploaded);
      return response(JSON.stringify({ items }), 200, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      });
    }

    if (path === "/upload" && req.method === "POST") {
      const length = Number(req.headers.get("Content-Length") || 0);
      if (length > MAX_BYTES) return response("Bild zu groß (max. 24 MB)", 413);
      const bytes = await req.arrayBuffer();
      if (bytes.byteLength > MAX_BYTES) return response("Bild zu groß (max. 24 MB)", 413);
      if (!bytes.byteLength) return response("Leere Datei", 400);
      const name = (url.searchParams.get("name") || "Bild").slice(0, 180);
      const id = crypto.randomUUID();
      await env.IMAGES.put(id, bytes, { metadata: { name, uploaded: Date.now(), type: req.headers.get("Content-Type") || "image/jpeg" } });
      return response(JSON.stringify({ id }), 201, { "Content-Type": "application/json" });
    }

    if (path === "/image" && req.method === "GET") {
      const id = url.searchParams.get("id");
      if (!id) return response("id fehlt", 400);
      const value = await env.IMAGES.get(id, "arrayBuffer");
      if (!value) return response("Nicht gefunden", 404);
      const meta = await env.IMAGES.getWithMetadata(id, "arrayBuffer");
      return response(value, 200, { "Content-Type": meta.metadata?.type || "image/jpeg", "Cache-Control": "public, max-age=60" });
    }

    if (path === "/image" && req.method === "DELETE") {
      const id = url.searchParams.get("id");
      if (!id) return response("id fehlt", 400);
      await env.IMAGES.delete(id);
      return response("ok");
    }

    if (path === "/images" && req.method === "DELETE") {
      let cursor;
      do {
        const page = await env.IMAGES.list({ cursor, limit: 100 });
        await Promise.all(page.keys.map(key => env.IMAGES.delete(key.name)));
        cursor = page.cursor;
      } while (cursor);
      return response("ok");
    }
    return response("Weihnachtsmarkt TV image sync worker", 200, { "Content-Type": "text/plain" });
  }
};

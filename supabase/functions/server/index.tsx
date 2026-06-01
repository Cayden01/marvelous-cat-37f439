import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const BUCKET = "clock-photos";
const KV_KEY = "clock-photos-map";

app.use("*", logger(console.log));
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

app.get("/make-server-c27c5a5b/health", (c) => c.json({ status: "ok" }));

function storage() {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  ).storage;
}

async function ensureBucket() {
  // createBucket is a no-op if the bucket already exists
  await storage().createBucket(BUCKET, { public: true });
}

// GET — return all stored hour → URL mappings
app.get("/make-server-c27c5a5b/photos", async (c) => {
  const photos = await kv.get(KV_KEY);
  return c.json(photos ?? {});
});

// POST — upload a photo for a given hour key
app.post("/make-server-c27c5a5b/photos", async (c) => {
  try {
    const form = await c.req.formData();
    const file = form.get("file") as File | null;
    const hourKey = form.get("hourKey") as string | null;

    if (!file || !hourKey) {
      return c.json({ error: "Missing file or hourKey" }, 400);
    }

    await ensureBucket();

    const buffer = await file.arrayBuffer();
    const path = `photos/${hourKey}`;

    const { error } = await storage().from(BUCKET).upload(path, buffer, {
      upsert: true,
      contentType: file.type,
    });

    if (error) return c.json({ error: error.message }, 500);

    const { data } = storage().from(BUCKET).getPublicUrl(path);
    // Append timestamp so replacing a photo busts the browser cache
    const url = `${data.publicUrl}?t=${Date.now()}`;

    const existing = (await kv.get(KV_KEY)) ?? {};
    await kv.set(KV_KEY, { ...existing, [hourKey]: url });

    return c.json({ url });
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

// DELETE — remove a photo for a given hour key
app.delete("/make-server-c27c5a5b/photos/:hourKey", async (c) => {
  try {
    const hourKey = c.req.param("hourKey");

    await storage().from(BUCKET).remove([`photos/${hourKey}`]);

    const existing = (await kv.get(KV_KEY)) ?? {};
    const updated = { ...existing };
    delete updated[hourKey];
    await kv.set(KV_KEY, updated);

    return c.json({ ok: true });
  } catch (e) {
    return c.json({ error: String(e) }, 500);
  }
});

Deno.serve(app.fetch);

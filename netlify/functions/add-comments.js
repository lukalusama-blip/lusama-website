import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
  const body = await req.json();
  const store = getStore("comments");
  const key = Date.now().toString();
  await store.setJSON(key, { ...body, createdAt: new Date().toISOString() }); // tumebadilisha date -> createdAt
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
};
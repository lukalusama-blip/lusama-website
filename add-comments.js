import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
  
  const body = await req.json();
  const store = getStore("comments");
  
  // 1. ACTION: LIKE
  if (body.action === 'like') {
    const comment = await store.get(body.id, { type: "json" });
    comment.likes = (comment.likes || 0) + 1;
    await store.setJSON(body.id, comment);
    return new Response(JSON.stringify({ success: true }));
  }
  
  // 2. ACTION: DELETE - Admin only
  if (body.action === 'delete') {
    await store.delete(body.id);
    return new Response(JSON.stringify({ success: true }));
  }
  
  // 3. ACTION: ADD NEW COMMENT/REPLY
  const key = Date.now().toString();
  const newComment = {
    name: body.name,
    region: body.region,
    message: body.message,
    parentId: body.parentId || null,
    likes: 0,
    createdAt: new Date().toISOString()
  };
  await store.setJSON(key, newComment);
  
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
};
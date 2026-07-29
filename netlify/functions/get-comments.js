import { getStore } from "@netlify/blobs";
export default async (req) => {
  const store = getStore("comments");
  const data = await req.json();
  const comment = { id: Date.now().toString(), ...data, date: new Date().toISOString() };
  const comments = await store.get("all", { type: "json" }) || [];
  comments.push(comment);
  await store.set("all", JSON.stringify(comments));
  return new Response(JSON.stringify({success: true}));
};
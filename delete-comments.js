import { getStore } from "@netlify/blobs";
export default async () => {
  const store = getStore("comments");
  const comments = await store.get("all", { type: "json" }) || [];
  return new Response(JSON.stringify(comments));
};
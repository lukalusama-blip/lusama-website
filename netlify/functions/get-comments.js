import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("comments");
  const { blobs } = await store.list();
  const comments = await Promise.all(
    blobs.map(async (blob) => await store.get(blob.key, { type: "json" }))
  );
  return new Response(JSON.stringify(comments.reverse()), {
    headers: { "Content-Type": "application/json" },
  });
};
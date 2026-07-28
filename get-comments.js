import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("comments");
  const { blobs } = await store.list();
  
  let comments = await Promise.all(
    blobs.map(async (blob) => {
      const data = await store.get(blob.key, { type: "json" });
      return { id: blob.key, ...data }
    })
  );
  
  // Sort by date mpya ziwe juu
  comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  return new Response(JSON.stringify(comments), {
    headers: { "Content-Type": "application/json" },
  });
};
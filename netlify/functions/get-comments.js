import { getStore } from '@netlify/blobs';

export default async () => {
  const store = getStore('comments');
  const { blobs } = await store.list();
  const comments = await Promise.all(blobs.map(b => store.get(b.key, {type: 'json'})));
  
  return new Response(JSON.stringify(comments), {
    headers: {'Content-Type': 'application/json'}
  });
}
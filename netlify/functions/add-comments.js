import { getStore } from '@netlify/blobs';

export default async (req) => {
  if(req.method !== 'POST') return new Response('Method not allowed', {status: 405});
  
  const { name, message, parentId } = await req.json();
  const store = getStore('comments');
  const id = Date.now().toString();
  
  await store.setJSON(id, { id, name, message, parentId, createdAt: new Date().toISOString() });
  
  return new Response(JSON.stringify({success: true}), {status: 200});
}
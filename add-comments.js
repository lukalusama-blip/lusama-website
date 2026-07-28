import { getStore } from '@netlify/blobs';

export default async (req) => {
  if(req.method !== 'POST') return new Response('Method not allowed', {status: 405});
  
  const store = getStore('comments');
  const data = await req.json();
  
  const comment = {
    id: Date.now().toString(),
    name: data.name,
    region: data.region,
    text: data.text,
    parentId: data.parentId,
    date: new Date().toISOString()
  };
  
  const comments = await store.get('all', {type: 'json'}) || [];
  comments.push(comment);
  await store.set('all', JSON.stringify(comments));
  
  return new Response(JSON.stringify({success: true}), {headers: {'Content-Type': 'application/json'}});
}
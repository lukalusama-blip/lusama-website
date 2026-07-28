import { createClient } from '@netlify/neon';
export default async (req, context) => {
  const sql = createClient(context);
  const comments = await sql`SELECT * FROM comments ORDER BY created_at DESC`;
  return new Response(JSON.stringify(comments));
};
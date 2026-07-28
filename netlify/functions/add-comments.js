import { createClient } from '@netlify/neon';
export default async (req, context) => {
  const sql = createClient(context);
  const { name, email, comment } = await req.json();
  await sql`INSERT INTO comments (name, email, comment) VALUES (${name}, ${email}, ${comment})`;
  return new Response('OK');
};
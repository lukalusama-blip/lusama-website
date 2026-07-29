export default async (req) => {
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
  
  const body = await req.json();
  const ADMIN_PASS_KEY = "admin_password";
  const store = getStore("settings");
  
  // Weka password default mara ya kwanza
  let currentPass = await store.get(ADMIN_PASS_KEY) || "lusama123";
  
  // 1. ACTION: CHANGE PASSWORD
  if (body.action === 'change') {
    await store.set(ADMIN_PASS_KEY, body.newPass);
    return new Response(JSON.stringify({ success: true }));
  }
  
  // 2. ACTION: LOGIN
  if (body.password === currentPass) {
    return new Response(JSON.stringify({ success: true }));
  } else {
    return new Response("Wrong Password", { status: 401 });
  }
};
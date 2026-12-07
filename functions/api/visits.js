// Cloudflare Pages Function: real visitor counter backed by a KV namespace bound as VISITS.
// Each page load sends POST /api/visits, which adds 1 and returns the new total.
const START = 128; // same starting number as the original site

async function readCount(env) {
  const stored = await env.VISITS.get("count");
  return stored ? parseInt(stored, 10) : START;
}

export async function onRequestPost({ env }) {
  const next = (await readCount(env)) + 1;
  await env.VISITS.put("count", String(next));
  return Response.json({ count: next }, { headers: { "Cache-Control": "no-store" } });
}

export async function onRequestGet({ env }) {
  return Response.json({ count: await readCount(env) }, { headers: { "Cache-Control": "no-store" } });
}

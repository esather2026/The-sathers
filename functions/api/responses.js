// GET /api/responses — returns every saved response, for the results page.
// Locked with the ADMIN_KEY secret set on this Pages project.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export async function onRequestGet({ request, env }) {
  if (!env.AVAILABILITY) return json({ error: 'Storage is not set up yet.' }, 500);
  if (!env.ADMIN_KEY) return json({ error: 'ADMIN_KEY is not set on the Pages project.' }, 500);
  if (request.headers.get('x-admin-key') !== env.ADMIN_KEY) return json({ error: 'Wrong key.' }, 401);

  const rows = [];
  let cursor;
  do {
    const page = await env.AVAILABILITY.list({ prefix: 'resp:', cursor });
    const vals = await Promise.all(page.keys.map((k) => env.AVAILABILITY.get(k.name, 'json')));
    rows.push(...vals.filter(Boolean));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  return json({ rows });
}

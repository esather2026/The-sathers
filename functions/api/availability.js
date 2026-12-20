// POST /api/availability — saves one person's availability to KV.
// Needs a KV namespace bound to this Pages project as AVAILABILITY.
// Each name has one record; submitting again replaces it.

const ROLES = ['sound', 'video', 'cam', 'slides'];
const FREQ = ['1', '2', '3', '4', 'flex'];
const WEEKS = ['1', '2', '3', '4', '5'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function onRequestPost({ request, env }) {
  if (!env.AVAILABILITY) return json({ error: 'Storage is not set up yet.' }, 500);

  let d;
  try {
    d = await request.json();
  } catch {
    return json({ error: 'Bad request.' }, 400);
  }

  const name = str(d.name, 60);
  if (!name) return json({ error: 'Pick your name first.' }, 400);

  const pick = (arr, allowed) => (Array.isArray(arr) ? [...new Set(arr.filter((v) => allowed.includes(v)))] : []);
  const roles = pick(d.roles, ROLES);
  const weeks = pick(d.weeks, WEEKS);
  const freq = FREQ.includes(d.freq) ? d.freq : '';
  if (!roles.length) return json({ error: 'Choose at least one role.' }, 400);
  if (!freq) return json({ error: 'Choose how often you want to serve.' }, 400);

  const blackouts = (Array.isArray(d.blackouts) ? d.blackouts : [])
    .filter((b) => b && DATE.test(b.from))
    .slice(0, 60)
    .map((b) => ({ from: b.from, to: DATE.test(b.to) && b.to > b.from ? b.to : '' }));

  const record = { name, roles, freq, weeks, blackouts, notes: str(d.notes, 1000), updated: Date.now() };
  const key = 'resp:' + name.toLowerCase().replace(/\s+/g, ' ');
  await env.AVAILABILITY.put(key, JSON.stringify(record));
  return json({ ok: true });
}

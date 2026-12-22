/* Serverless function: reads the public GitHub contributions page for papi-corvo
   and returns the calendar as JSON. No GitHub token is needed.
   Route: /api/contributions (Vercel Node function). */

const USER = 'papi-corvo';
const SOURCE = `https://github.com/users/${USER}/contributions`;

function parseContributions(html) {
  const counts = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*for="contribution-day-component-(\d+)-(\d+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^([\d,]+)\s+contributions?\s+on\b/.exec(m[3].trim());
    counts.set(m[1] + '-' + m[2], n ? Number(n[1].replace(/,/g, '')) : 0);
  }
  const days = [];
  for (const m of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="contribution-day-component-(\d+)-(\d+)"[^>]*data-level="(\d)"/g)) {
    const key = m[2] + '-' + m[3];
    days.push({ d: m[1], r: Number(m[2]), w: Number(m[3]), l: Number(m[4]), c: counts.get(key) || 0 });
  }
  days.sort((a, b) => a.d.localeCompare(b.d));
  const total = days.reduce((s, x) => s + x.c, 0);
  const max = days.reduce((s, x) => Math.max(s, x.c), 0);
  const activeDays = days.filter(x => x.c > 0).length;
  const weeks = days.reduce((s, x) => Math.max(s, x.w + 1), 0);
  return { updated: new Date().toISOString(), total, max, activeDays, weeks, days };
}

module.exports = async (req, res) => {
  try {
    const r = await fetch(SOURCE, { headers: { 'user-agent': 'Mozilla/5.0 (portfolio contributions)', accept: 'text/html' } });
    if (!r.ok) throw new Error('GitHub returned ' + r.status);
    const data = parseContributions(await r.text());
    if (!data.days.length) throw new Error('No contribution days found');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    res.end(JSON.stringify(data));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: String((err && err.message) || err) }));
  }
};

module.exports.parseContributions = parseContributions;

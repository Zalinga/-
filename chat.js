const FACTS = `Candidate: Bikramjeet Singh, independent candidate. Goals: good government schools; clinics and affordable medicines; youth jobs and skills; clean water, drainage and streets; public accounts of development funds; safety for women, children and elders. Join: fill the "Join us" form on the site, which opens WhatsApp. Appointment: fill the booking form; the team confirms on WhatsApp.`;
const hits = new Map();
module.exports = async (req, res) => {
  const o = req.headers.origin || "";
  if (o === "https://azaadumidwar-vercel-app.translate.goog") res.setHeader("Access-Control-Allow-Origin", o);
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).end();
  const q = String((req.body || {}).q || "").slice(0, 500);
  const ip = req.headers["x-forwarded-for"] || "?", now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (!q || recent.length >= 8) return res.status(429).json({ error: "limit" });
  hits.set(ip, [...recent, now]);
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 600, messages: [{ role: "user", content: q }],
        system: "You are the AI assistant on a candidate's campaign website. Reply briefly in the user's language, Punjabi if unclear. Use only these facts; if the answer is not there, say the team will help. Never invent promises or results, never comment on other candidates or parties, and never say an appointment is confirmed.\n" + FACTS })
    });
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    const a = d.content.filter(c => c.type === "text").map(c => c.text).join("");
    if (!a) throw new Error("empty");
    res.status(200).json({ a });
  } catch (e) { console.error(e.message); res.status(502).json({ error: "unavailable" }); }
};

const MAX_ITEMS = 50;
const MAX_TOTAL_CHARS = 25000;
const LANGUAGE_CODE = /^[a-zA-Z0-9-]{2,20}$/;

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Google Cloud Translation is not configured." });

  const body = req.body || {};
  const target = typeof body.target === "string" ? body.target : "";
  const values = Array.isArray(body.q) ? body.q : [body.q];
  if (!LANGUAGE_CODE.test(target) || values.length < 1 || values.length > MAX_ITEMS) {
    return res.status(400).json({ error: "Invalid translation request." });
  }
  if (!values.every((value) => typeof value === "string" && value.length <= 5000)) {
    return res.status(400).json({ error: "Translation text is invalid or too long." });
  }
  const totalChars = values.reduce((sum, value) => sum + value.length, 0);
  if (totalChars > MAX_TOTAL_CHARS) return res.status(413).json({ error: "Translation request is too large." });
  if (target.toLowerCase() === "en") return res.status(200).json({ translations: values });

  try {
    const params = new URLSearchParams();
    params.set("target", target);
    params.set("format", "text");
    values.forEach((value) => params.append("q", value));
    const upstream = await fetch("https://translation.googleapis.com/language/translate/v2?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString()
    });
    const data = await upstream.json();
    if (!upstream.ok || !Array.isArray(data?.data?.translations)) {
      return res.status(502).json({ error: "The translation provider could not complete this request." });
    }
    return res.status(200).json({ translations: data.data.translations.map((item) => item.translatedText) });
  } catch {
    return res.status(502).json({ error: "The translation service is temporarily unavailable." });
  }
};
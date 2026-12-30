module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Google Cloud Translation is not configured." });

  try {
    const url = new URL("https://translation.googleapis.com/language/translate/v2/languages");
    url.searchParams.set("target", "en");
    url.searchParams.set("key", apiKey);
    const upstream = await fetch(url);
    const data = await upstream.json();
    if (!upstream.ok || !Array.isArray(data?.data?.languages)) {
      return res.status(502).json({ error: "The language catalogue is temporarily unavailable." });
    }
    return res.status(200).json({
      languages: data.data.languages.map(({ language, name }) => ({ code: language, name: name || language }))
    });
  } catch {
    return res.status(502).json({ error: "Could not retrieve the language catalogue." });
  }
};
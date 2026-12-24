const { tmdbFetch } = require("./_lib");

// Only these TMDB paths can be requested, so the token can't be used for anything else.
const ALLOWED = /^(movie\/(now_playing|popular|top_rated|upcoming)|movie\/\d+(\/videos)?)$/;

module.exports = async (req, res) => {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const { path } = req.query;
  if (typeof path !== "string" || !ALLOWED.test(path)) {
    return res.status(400).json({ error: "Unsupported path" });
  }

  try {
    // A single movie also includes its videos, so the movie page needs one request.
    const params = /^movie\/\d+$/.test(path) ? { append_to_response: "videos" } : {};
    const data = await tmdbFetch(path, params);
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Could not load movies" });
  }
};

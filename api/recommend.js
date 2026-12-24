const { tmdbFetch, hit, verifyUser } = require("./_lib");

const MAX_QUERY_LENGTH = 150;
const PER_USER_PER_HOUR = 10;
const ALL_USERS_PER_DAY = 200;
const DEFAULT_RESULTS = 20;
const MAX_RESULTS = 30;
// Ask for a few extra titles, because some may not be found on TMDB.
const SPARE_TITLES = 5;

async function suggestTitles(query) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-6-luna",
      reasoning_effort: "none",
      max_completion_tokens: 1200,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "movies",
          strict: true,
          schema: {
            type: "object",
            properties: {
              count: { type: "integer" },
              titles: { type: "array", items: { type: "string" } },
            },
            required: ["count", "titles"],
            additionalProperties: false,
          },
        },
      },
      messages: [
        {
          role: "system",
          content:
            "You recommend movies. Set count to the number of movies the user asks for " +
            `(at most ${MAX_RESULTS}), or ${DEFAULT_RESULTS} if they give no number. ` +
            `Then list count plus ${SPARE_TITLES} different real movie titles that match the request, best first, ` +
            "using the titles as listed on TMDB. " +
            "If the request is not about movies, set count to 0 and return an empty list.",
        },
        { role: "user", content: query },
      ],
    }),
  });
  if (!response.ok) throw new Error(`OpenAI ${response.status}: ${await response.text()}`);

  const data = await response.json();
  const { count, titles } = JSON.parse(data.choices[0].message.content);
  const limit = Math.min(Math.max(count, 0), MAX_RESULTS);
  return { limit, titles: titles.slice(0, limit + SPARE_TITLES) };
}

// TMDB search also returns parodies and fan films, so keep one result per title:
// the most voted exact title match, or else the most voted result.
function pickBestMatch(title, results) {
  const normalize = (text) => (text || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const withPoster = results.filter((movie) => movie.poster_path);
  const exact = withPoster.filter((movie) => normalize(movie.title) === normalize(title));
  const candidates = exact.length ? exact : withPoster;
  return candidates.sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0))[0];
}

async function recommend(query) {
  const { limit, titles } = await suggestTitles(query);
  const matches = await Promise.all(
    [...new Set(titles)].map((title) =>
      tmdbFetch("search/movie", { query: title, include_adult: "false" })
        .then((data) => pickBestMatch(title, data.results || []))
        .catch(() => undefined)
    )
  );
  const unique = new Map(matches.filter(Boolean).map((movie) => [movie.id, movie]));
  return [...unique.values()].slice(0, limit);
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
  if (!query || query.length > MAX_QUERY_LENGTH) {
    return res.status(400).json({ error: `Enter up to ${MAX_QUERY_LENGTH} characters.` });
  }

  try {
    const uid = await verifyUser(req);
    if (!uid) return res.status(401).json({ error: "Please sign in again." });

    if ((await hit(`user:${uid}`, 3600)) > PER_USER_PER_HOUR) {
      return res.status(429).json({ error: "Search limit reached. Try again in an hour." });
    }
    if ((await hit("all-users", 86400)) > ALL_USERS_PER_DAY) {
      return res.status(429).json({ error: "The daily AI search limit is used up. Try again tomorrow." });
    }

    const movies = await recommend(query);
    return res.status(200).json({ movies });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "AI search is unavailable right now." });
  }
};

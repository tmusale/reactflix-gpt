// Shared server helpers. Files starting with "_" are not exposed as routes by Vercel.
const TMDB_BASE = "https://api.themoviedb.org/3";

async function tmdbFetch(path, params = {}) {
  const url = new URL(`${TMDB_BASE}/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.TMDB_KEY}`,
    },
  });
  if (!response.ok) throw new Error(`TMDB ${response.status}`);
  return response.json();
}

// Fallback counter. It is per server instance and resets on cold start,
// so configure Upstash Redis in production for a limit that holds.
const memory = new Map();

async function hit(key, windowSeconds) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["SET", key, 0, "EX", windowSeconds, "NX"],
        ["INCR", key],
      ]),
    });
    if (!response.ok) throw new Error(`Rate limit store ${response.status}`);
    const results = await response.json();
    return results[1].result;
  }

  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

// Returns the Firebase uid for a valid ID token, otherwise null.
async function verifyUser(req) {
  const [scheme, idToken] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !idToken) return null;

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.FIREBASE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    }
  );
  if (!response.ok) return null;
  const data = await response.json();
  return data.users?.[0]?.localId || null;
}

module.exports = { tmdbFetch, hit, verifyUser };

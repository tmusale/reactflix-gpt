import { auth } from "./firebase";

const readJson = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
};

export const fetchTmdb = async (path) =>
  readJson(await fetch(`/api/tmdb?path=${encodeURIComponent(path)}`));

export const fetchRecommendations = async (query) => {
  const token = await auth.currentUser?.getIdToken();
  return readJson(
    await fetch("/api/recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
    })
  );
};

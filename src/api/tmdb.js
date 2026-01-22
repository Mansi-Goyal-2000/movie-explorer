const BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = "b5f2064412eb9f6aead2cb4f127f5b16";

export const fetchMovies = async ({ query, page, filters }) => {
  const params = new URLSearchParams({
    api_key: API_KEY,
    query,
    page,
    with_genres: filters.genre || "",
    primary_release_year: filters.year || "",
    "vote_average.gte": filters.rating || "",
  });

  const res = await fetch(`${BASE_URL}/search/movie?${params}`);
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
};

export const fetchMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  if (!res.ok) throw new Error("Failed to fetch movie details");
  return res.json();
};

export const fetchRelatedMovies = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/similar?api_key=${API_KEY}`);
  if (!res.ok) throw new Error("Failed to fetch related movies");
  return res.json();
};

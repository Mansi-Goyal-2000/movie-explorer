import { fetchMovies } from "../api/tmdb";
import { useMovieContext } from "../context/MovieContext";

export const useMovies = () => {
  const { setMovies, setLoading, setError, filters } = useMovieContext();

  const searchMovies = async (query, page = 1) => {
    try {
      setLoading(true);
      const data = await fetchMovies({ query, page, filters });
      setMovies(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { searchMovies };
};

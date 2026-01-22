import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import { useMovies } from "../hooks/useMovies";
import { useMovieContext } from "../context/MovieContext";

export default function Home() {
  const { movies, loading, error } = useMovieContext();
  const { searchMovies } = useMovies();

  return (
    <>
      <SearchBar onSearch={searchMovies} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <MovieList movies={movies} />
    </>
  );
}

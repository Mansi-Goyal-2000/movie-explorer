import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  if (!movies.length) return <p>No movies found</p>;

  return (
    <div>
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}

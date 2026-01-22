import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetails, fetchRelatedMovies } from "../api/tmdb";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    fetchMovieDetails(id).then(setMovie);
    fetchRelatedMovies(id).then((res) => setRelated(res.results));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <>
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>

      <h3>Related Movies</h3>
      {related.map((m) => (
        <p key={m.id}>{m.title}</p>
      ))}
    </>
  );
}

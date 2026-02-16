import { Link, useParams } from "react-router-dom";

export default function MovieDetails({ movies }) {
  const { id } = useParams();
  const movieIndex = Number(id);
  const movie = Number.isNaN(movieIndex) ? null : movies[movieIndex];

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        allowFullScreen
      ></iframe>

      <br />
      <br />

      <Link to="/">Back to Home</Link>
    </div>
  );
}

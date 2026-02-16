import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`}>
      <div className="movies">
        <div className="movie"></div>
        <img
            src={movie.posterURL}
            alt={movie.title}
            width="150"
        />
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <p>Rating: {movie.rating}</p>
      </div>
    </Link>
  );
}

export default MovieCard;

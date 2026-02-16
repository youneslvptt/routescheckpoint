import React, { useState } from "react";
import Filter from "./Filter";
import MovieCard from "./Moviecard";
import AddMovie from "./Addamovie";

export default function Movielist({ movies, addMovie }) {
  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const filteredMovies = movies
    .map((movie, index) => ({ ...movie, id: index }))
    .filter(
      (movie) =>
        movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
        movie.rating >= rateFilter
    );

  return (
    <>
      <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />
      <div>
        <h1>Movies App</h1>
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}

        <AddMovie addMovie={addMovie} />
      </div>
    </>
  );
}

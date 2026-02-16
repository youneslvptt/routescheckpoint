import { useState } from "react";
import "./App.css";
import Movielist from "./Movielist";
import { Routes, Route } from "react-router-dom";
import MovieDetails from "./Moviedetails";


function App() {
  const [movies, setMovies] = useState([
    {
      title: "The Dark Knight",
      description: "Batman faces the Joker in Gotham City.",
      posterURL: "darkn.webp",
      rating: 5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
    },
    {
      title: "Fight Club",
      description: "An underground fight club spirals out of control.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/qtRKdVHc-cE",
    },
  ]);

  const addMovie = (newMovie) => {
    setMovies((prevMovies) => [...prevMovies, newMovie]);
  };

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Movielist movies={movies} addMovie={addMovie} />} />
          <Route path="/movies/:id" element={<MovieDetails movies={movies} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

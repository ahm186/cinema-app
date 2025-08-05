import React, { useState } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import { Container } from "react-bootstrap";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voleur qui infiltre les rêves pour voler des secrets.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 8
    },
    {
      title: "Interstellar",
      description: "Un voyage à travers l'espace pour sauver l'humanité.",
      posterURL: "https://m.media-amazon.com/images/I/71yAz8P4fKL._AC_SY679_.jpg",
      rating: 9
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <Container style={{ marginTop: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🎥 Ma Bibliothèque de Films</h1>
      <Filter setTitleFilter={setTitleFilter} setRatingFilter={setRatingFilter} />
      <AddMovie addMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </Container>
  );
}

export default App;

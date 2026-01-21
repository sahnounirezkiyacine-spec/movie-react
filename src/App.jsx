import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieDetails from "./components/MovieDetails";

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A science fiction movie about dreams within dreams.",
      details:
        "Inception explores the human subconscious and the idea of planting thoughts through dreams. It combines action, philosophy, and science fiction.",
      posterURL: "https://m.media-amazon.com/images/I/51nbVEuw1HL._AC_.jpg",
      rate: 5,
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A journey through space and time to save humanity.",
      details:
        "Interstellar is a powerful science fiction movie that focuses on space exploration, time dilation, and the emotional bond between humans.",
      posterURL: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg",
      rate: 4,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rate >= rateFilter
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <h1>🎬 Movie App</h1>
            <Filter
              setTitleFilter={setTitleFilter}
              setRateFilter={setRateFilter}
            />
            <MovieList movies={filteredMovies} />
          </>
        }
      />

      <Route
        path="/movie/:id"
        element={<MovieDetails movies={movies} />}
      />
    </Routes>
  );
};

export default App;

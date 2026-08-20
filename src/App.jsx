import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import AddMovieForm from "./components/AddMovieForm";
import MovieList from "./components/MovieList";

function App() {
  // =========================
  // Movies Dataset
  // =========================

  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Interstellar",
      genre: "Sci-Fi",
      year: 2014,
      rating: "9/10",
    },
    {
      id: 2,
      title: "Inception",
      genre: "Sci-Fi, Thriller",
      year: 2010,
      rating: "8.8/10",
    },
    {
      id: 3,
      title: "The Dark Knight",
      genre: "Action, Crime",
      year: 2008,
      rating: "9/10",
    },
    {
      id: 4,
      title: "The Shawshank Redemption",
      genre: "Drama",
      year: 1994,
      rating: "9.3/10",
    },
    {
      id: 5,
      title: "Avengers: Endgame",
      genre: "Action, Adventure",
      year: 2019,
      rating: "8.4/10",
    },
    {
      id: 6,
      title: "Parasite",
      genre: "Drama, Thriller",
      year: 2019,
      rating: "8.5/10",
    },
    {
      id: 7,
      title: "The Matrix",
      genre: "Sci-Fi, Action",
      year: 1999,
      rating: "8.7/10",
    },
    {
      id: 8,
      title: "Gladiator",
      genre: "Action, Drama",
      year: 2000,
      rating: "8.5/10",
    },
    {
      id: 9,
      title: "Titanic",
      genre: "Romance, Drama",
      year: 1997,
      rating: "7.9/10",
    },
  ]);

  // =========================
  // Search State
  // =========================

  const [search, setSearch] = useState("");

  // =========================
  // Genre State
  // =========================

  const [genre, setGenre] = useState("All");

  // =========================
  // Feature 3: Add Movie
  // =========================

  function addMovie(movie) {
    const newMovie = {
      ...movie,
      id: Date.now(),
    };

    setMovies((currentMovies) => [
      ...currentMovies,
      newMovie,
    ]);
  }

  // =========================
  // Feature 4: Delete Movie
  // =========================

  function deleteMovie(id) {
    setMovies((currentMovies) =>
      currentMovies.filter((movie) => movie.id !== id)
    );
  }

  // =========================
  // Feature 1 + Feature 2
  // Search + Genre Filter
  // =========================

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      genre === "All" ||
      movie.genre.split(", ").includes(genre);

    return matchesSearch && matchesGenre;
  });

  // =========================
  // Feature 6: Clear Filters
  // =========================

  function clearFilters() {
    setSearch("");
    setGenre("All");
  }

  return (
    <div className="app">

      {/* Header */}
      <Header />

      <main className="container">

        {/* =========================
            Search + Filter
        ========================= */}

        <section className="filters">

          <input
            className="search-input"
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            className="genre-select"
            value={genre}
            onChange={(event) =>
              setGenre(event.target.value)
            }
          >
            <option value="All">All Genres</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Crime">Crime</option>
            <option value="Drama">Drama</option>
            <option value="Romance">Romance</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Thriller">Thriller</option>
          </select>

          <button
            className="clear-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </section>

        {/* =========================
            Movie Counter
        ========================= */}

        <h2 className="movie-count">
          {filteredMovies.length}{" "}
          {filteredMovies.length === 1
            ? "Movie"
            : "Movies"}{" "}
          Found
        </h2>

        {/* =========================
            Add Movie
        ========================= */}

        <AddMovieForm
          onAddMovie={addMovie}
        />

        {/* =========================
            Movie List
        ========================= */}

        <MovieList
          movies={filteredMovies}
          onDelete={deleteMovie}
        />

      </main>
    </div>
  );
}

export default App;
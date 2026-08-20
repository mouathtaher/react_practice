import { useState } from "react";

function AddMovieForm({ onAddMovie }) {

  // Form states

  const [title, setTitle] = useState("");

  const [genre, setGenre] =
    useState("Action");

  const [year, setYear] = useState("");

  const [rating, setRating] =
    useState("");

  // =========================
  // Submit Form
  // =========================

  function handleSubmit(event) {

    event.preventDefault();

    // Check empty fields

    if (!title || !year || !rating) {

      alert("Please fill in all fields.");

      return;
    }

    // Create new movie

    const newMovie = {
      title: title,
      genre: genre,
      year: Number(year),
      rating: rating,
    };

    // Send movie to App

    onAddMovie(newMovie);

    // Clear form

    setTitle("");
    setGenre("Action");
    setYear("");
    setRating("");
  }

  return (
    <section className="add-movie-section">

      <h2>Add a New Movie</h2>

      <form
        className="movie-form"
        onSubmit={handleSubmit}
      >

        {/* Title */}

        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
        />

        {/* Genre */}

        <select
          value={genre}
          onChange={(event) =>
            setGenre(event.target.value)
          }
        >
          <option value="Action">
            Action
          </option>

          <option value="Adventure">
            Adventure
          </option>

          <option value="Crime">
            Crime
          </option>

          <option value="Drama">
            Drama
          </option>

          <option value="Romance">
            Romance
          </option>

          <option value="Sci-Fi">
            Sci-Fi
          </option>

          <option value="Thriller">
            Thriller
          </option>

        </select>

        {/* Year */}

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(event) =>
            setYear(event.target.value)
          }
        />

        {/* Rating */}

        <input
          type="text"
          placeholder="Rating e.g. 9/10"
          value={rating}
          onChange={(event) =>
            setRating(event.target.value)
          }
        />

        {/* Submit */}

        <button
          className="add-button"
          type="submit"
        >
          ➕ Add Movie
        </button>

      </form>

    </section>
  );
}

export default AddMovieForm;
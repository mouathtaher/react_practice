import { useState } from "react";

function MovieCard({
  id,
  title,
  genre,
  year,
  rating,
  onDelete,
}) {

  // =========================
  // Feature: Show / Hide Details
  // =========================

  const [showDetails, setShowDetails] =
    useState(false);

  // =========================
  // Feature 5: Favorite
  // =========================

  const [favorite, setFavorite] =
    useState(false);

  return (
    <article className="movie-card">

      {/* Movie Header */}

      <div className="movie-card-header">

        <h2>{title}</h2>

        {favorite && (
          <span className="favorite-icon">
            ❤️
          </span>
        )}

      </div>

      {/* Movie Information */}

      <p className="movie-genre">
        🎬 {genre}
      </p>

      <p className="movie-year">
        📅 {year}
      </p>

      <p className="movie-rating">
        ⭐ {rating}
      </p>

      {/* =========================
          Show Details
      ========================= */}

      {showDetails && (

        <div className="movie-details">

          <p>
            <strong>Title:</strong> {title}
          </p>

          <p>
            <strong>Genre:</strong> {genre}
          </p>

          <p>
            <strong>Year:</strong> {year}
          </p>

          <p>
            <strong>Rating:</strong> {rating}
          </p>

        </div>

      )}

      {/* =========================
          Buttons
      ========================= */}

      <div className="movie-actions">

        {/* Show / Hide */}

        <button
          className="details-button"
          onClick={() =>
            setShowDetails(!showDetails)
          }
        >
          {showDetails
            ? "Hide Details"
            : "Show Details"}
        </button>

        {/* Favorite */}

        <button
          className="favorite-button"
          onClick={() =>
            setFavorite(!favorite)
          }
        >
          {favorite
            ? "❤️ Favorite"
            : "♡ Add Favorite"}
        </button>

        {/* Delete */}

        <button
          className="delete-button"
          onClick={() => onDelete(id)}
        >
          🗑️ Delete
        </button>

      </div>

    </article>
  );
}

export default MovieCard;
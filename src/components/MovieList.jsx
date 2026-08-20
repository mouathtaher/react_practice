import MovieCard from "./MovieCard";

function MovieList({ movies, onDelete }) {

  if (movies.length === 0) {
    return (
      <div className="no-movies">

        <h2>No movies found</h2>

        <p>
          Try another search or genre.
        </p>

      </div>
    );
  }

  return (
    <section className="movie-list">

      {movies.map((movie) => (

        <MovieCard
          key={movie.id}
          id={movie.id}
          title={movie.title}
          genre={movie.genre}
          year={movie.year}
          rating={movie.rating}
          onDelete={onDelete}
        />

      ))}

    </section>
  );
}

export default MovieList;
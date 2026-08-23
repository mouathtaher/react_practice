from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel

app = FastAPI(
    title="Movie Watchlist API",
    description="A simple backend API for managing movies",
    version="1.0.0"
)


movies = [
    {
        "id": 1,
        "title": "Interstellar",
        "genre": "Sci-Fi",
        "year": 2014,
        "rating": 9.0,
    },
    {
        "id": 2,
        "title": "Inception",
        "genre": "Sci-Fi, Thriller",
        "year": 2010,
        "rating": 8.8,
    },
    {
        "id": 3,
        "title": "The Dark Knight",
        "genre": "Action, Crime",
        "year": 2008,
        "rating": 9.0,
    },
]


class Movie(BaseModel):
    title: str
    genre: str
    year: int
    rating: float


@app.get("/")
def home():
    return {
        "message": "Welcome to Movie Watchlist API"
    }


@app.get("/movies")
def get_movies(genre: str = None, limit: int = None):

    result = movies

    if genre:
        result = [
            movie
            for movie in result
            if genre.lower() in movie["genre"].lower()
        ]

    if limit:
        result = result[:limit]

    return result


@app.get("/movies/{movie_id}")
def get_movie(movie_id: int):

    for movie in movies:

        if movie["id"] == movie_id:
            return movie

    raise HTTPException(
        status_code=404,
        detail="Movie not found"
    )


@app.post(
    "/movies",
    status_code=status.HTTP_201_CREATED
)
def create_movie(movie: Movie):

    new_movie = {
        "id": max(item["id"] for item in movies) + 1 if movies else 1,
        "title": movie.title,
        "genre": movie.genre,
        "year": movie.year,
        "rating": movie.rating,
    }

    movies.append(new_movie)

    return new_movie


@app.put("/movies/{movie_id}")
def update_movie(movie_id: int, updated_movie: Movie):

    for index, movie in enumerate(movies):

        if movie["id"] == movie_id:

            movies[index] = {
                "id": movie_id,
                "title": updated_movie.title,
                "genre": updated_movie.genre,
                "year": updated_movie.year,
                "rating": updated_movie.rating,
            }

            return movies[index]

    raise HTTPException(
        status_code=404,
        detail="Movie not found"
    )


@app.delete("/movies/{movie_id}")
def delete_movie(movie_id: int):

    for movie in movies:

        if movie["id"] == movie_id:

            movies.remove(movie)

            return {
                "message": "Movie deleted successfully"
            }

    raise HTTPException(
        status_code=404,
        detail="Movie not found"
    )
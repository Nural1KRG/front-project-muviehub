import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import Badge from "../components/Badge";
import RatingStars from "../components/RatingStars";
import Button from "../components/Button";
import { useMovies } from "../context/MoviesContext";
import { useFavorites } from "../context/FavoritesContext";
import { genreColors } from "../data/movies";

function MovieDetailsPage() {
  const { id } = useParams(); // значение из URL /movie/:id всегда строка
  const { movies, loading } = useMovies();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  const movie = movies.find((m) => String(m.id) === id);

  useEffect(() => {
    document.title = movie ? `MovieHub — ${movie.title}` : "MovieHub";
  }, [movie]);

  if (loading) {
    return <p className="status"><span className="spinner" aria-hidden="true" />Loading movie...</p>;
  }
  if (!movie) {
    return (
      <Container maxWidth="700px">
        <div className="empty-page">
          <h1>Фильм не найден</h1>
          <p>Фильма с номером «{id}» нет в каталоге.</p>
          <Link to="/movies" className="btn btn-primary">В каталог</Link>
        </div>
      </Container>
    );
  }

  const favorite = isFavorite(movie.id);
  return (
    <Container maxWidth="1000px">
      <article className="details">
        <img src={movie.imageUrl} alt={movie.title} />
        <div className="details-info">
          <Badge label={movie.genre} colorScheme={genreColors[movie.genre] || "green"} />
          <h1>{movie.title} <span className="year">{movie.year}</span></h1>
          <RatingStars score={movie.rating} reviewsCount={movie.reviewsCount} />
          <p>{movie.description}</p>
          <p className="price">{movie.price === 0 ? "Бесплатно" : `Аренда: $${movie.price}`}</p>
          <div className="details-actions">
            <Button
              text={favorite ? "♥ Убрать из избранного" : "♡ В избранное"}
              variant={favorite ? "secondary" : "primary"}
              onClick={() => (favorite ? removeFromFavorites(movie.id) : addToFavorites(movie))}
            />
            <Link to="/movies" className="btn btn-outline">← В каталог</Link>
          </div>
        </div>
      </article>
    </Container>
  );
}
export default MovieDetailsPage;

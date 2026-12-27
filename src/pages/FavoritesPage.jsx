import { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import MovieCard from "../components/MovieCard";
import Button from "../components/Button";
import { useFavorites } from "../context/FavoritesContext";

// Используется на двух маршрутах: /favorites и вложенном /profile/favorites
function FavoritesPage() {
  const { favorites, totalCount, clearFavorites } = useFavorites();

  useEffect(() => {
    document.title = "MovieHub — Favorites";
  }, []);

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader title="Избранное" subtitle={`Фильмов в избранном: ${totalCount}`} align="left" />
        {totalCount === 0 ? (
          <div className="empty-page">
            <p>Пока пусто. Нажмите ♡ на карточке фильма, чтобы добавить его сюда.</p>
            <Link to="/movies" className="btn btn-primary">Открыть каталог</Link>
          </div>
        ) : (
          <>
            <div className="grid">
              {favorites.map((movie) => (
                <MovieCard key={movie.id} {...movie} />
              ))}
            </div>
            <div className="center-row">
              <Button text="Очистить избранное" variant="outline" onClick={clearFavorites} />
            </div>
          </>
        )}
      </section>
    </Container>
  );
}
export default FavoritesPage;

import { useState } from "react";
import Badge from "./Badge";
import RatingStars from "./RatingStars";
import Button from "./Button";
import FavoriteButton from "./FavoriteButton";
import QuantitySelector from "./QuantitySelector";
import { genreColors } from "../data/movies";
import { useFavorites } from "../context/FavoritesContext";

// Lab 2: данные фильма приходят через Props. Lab 3: добавлены FavoriteButton и QuantitySelector.
function MovieCard({ id, title, description, imageUrl, price, rating, reviewsCount, genre, year, onDetails }) {
  // Избранное берётся из FavoritesContext — App не передаёт ни состояние, ни обработчики
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const favorite = isFavorite(id);
  const handleToggleFavorite = () =>
    favorite
      ? removeFromFavorites(id)
      : addToFavorites({ id, title, description, imageUrl, price, rating, reviewsCount, genre, year });

  // quantity — число билетов именно для этой карточки; меняется по [-]/[+], пересчитывается итоговая цена
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="movie-card">
      <div className="poster">
        <img src={imageUrl} alt={title} />
        <FavoriteButton isFavorite={favorite} onToggle={handleToggleFavorite} />
      </div>
      <div className="movie-body">
        <Badge label={genre} colorScheme={genreColors[genre] || "green"} />
        <h3>{title} <span className="year">{year}</span></h3>
        <p>{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} />
        <div className="tickets">
          <span>Билеты</span>
          <QuantitySelector value={quantity} onChange={setQuantity} />
        </div>
        <div className="movie-footer">
          <span className="price">{price === 0 ? "Бесплатно" : `$${(price * quantity).toFixed(2)}`}</span>
          <Button text="Подробнее" variant="outline" onClick={onDetails} />
        </div>
      </div>
    </article>
  );
}
export default MovieCard;

import { useState } from "react";
import Badge from "./Badge";
import RatingStars from "./RatingStars";
import Button from "./Button";
import FavoriteButton from "./FavoriteButton";
import QuantitySelector from "./QuantitySelector";
import { genreColors } from "../data/movies";

// Lab 2: данные фильма приходят через Props. Lab 3: добавлены FavoriteButton и QuantitySelector.
function MovieCard({ title, description, imageUrl, price, rating, reviewsCount, genre, year, isFavorite, onToggleFavorite, onDetails }) {
  // quantity — число билетов именно для этой карточки; меняется по [-]/[+], пересчитывается итоговая цена
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="movie-card">
      <div className="poster">
        <img src={imageUrl} alt={title} />
        <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} />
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

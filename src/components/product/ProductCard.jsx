import { memo } from "react";
import { Link } from "react-router-dom";
import Badge from "../common/Badge";
import Button from "../common/Button";
import RatingStars from "../common/RatingStars";
import FavoriteButton from "./FavoriteButton";
import { genreColors } from "../../data/movies";
import { formatPrice } from "../../utils/format";

// Карточка фильма. Получает объект product и функции от родителя (ProductList).
// React.memo: карточка перерисовывается, только если изменились product, isFavorite или функции.
// Поэтому ProductList передаёт одни и те же (стабильные) функции из контекстов.
function ProductCard({ product, isFavorite, onToggleFavorite, onAddToCart }) {
  const { id, title, description, imageUrl, price, rating, reviewsCount, genre, year } = product;

  return (
    <article className="movie-card">
      <div className="poster">
        <Link to={`/products/${id}`}><img src={imageUrl} alt={title} /></Link>
        <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(product)} />
      </div>
      <div className="movie-body">
        <Badge label={genre} colorScheme={genreColors[genre] || "green"} />
        <h3><Link to={`/products/${id}`}>{title}</Link> <span className="year">{year}</span></h3>
        <p>{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} />
        <div className="movie-footer">
          <span className="price">{formatPrice(price)}</span>
          <Button variant="primary" onClick={() => onAddToCart(product)}>В корзину</Button>
        </div>
        <Link className="btn btn-outline" to={`/products/${id}`}>Подробнее</Link>
      </div>
    </article>
  );
}
export default memo(ProductCard);

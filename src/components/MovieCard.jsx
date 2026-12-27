import Badge from "./Badge";
import RatingStars from "./RatingStars";
import Button from "./Button";


const genreColors = { Action: "red", Horror: "red", Comedy: "yellow", Drama: "yellow", "Sci-Fi": "green" };

function MovieCard({ title, description, imageUrl, price, rating, reviewsCount, genre, year, onDetails }) {
  return (
    <article className="movie-card">
      <img src={imageUrl} alt={title} />
      <div className="movie-body">
        <Badge label={genre} colorScheme={genreColors[genre] || "green"} />
        <h3>{title} <span className="year">{year}</span></h3>
        <p>{description}</p>
        <RatingStars score={rating} reviewsCount={reviewsCount} />
        <div className="movie-footer">
          <span className="price">{price === 0 ? "Бесплатно" : `$${price}`}</span>
          <Button text="Подробнее" variant="outline" onClick={onDetails} />
        </div>
      </div>
    </article>
  );
}
export default MovieCard;

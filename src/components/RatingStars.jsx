// Задание 9. score — оценка (0–5), reviewsCount — число отзывов
function RatingStars({ score, reviewsCount }) {
  const full = Math.round(score);
  return (
    <div className="rating">
      <span className="stars">{"★".repeat(full)}{"☆".repeat(5 - full)}</span>
      <strong>{score}</strong>
      <small>{reviewsCount} reviews</small>
    </div>
  );
}
export default RatingStars;

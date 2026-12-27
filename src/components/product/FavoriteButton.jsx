// Кнопка «в избранное». Отображает ♡ / ♥ и вызывает onToggle; состояние избранного хранит FavoritesContext.
function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className={isFavorite ? "fav-btn active" : "fav-btn"}
      onClick={onToggle}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
    >
      {isFavorite ? "♥" : "♡"}
    </button>
  );
}
export default FavoriteButton;

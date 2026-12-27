// Lab 3 · Задание 7. Кнопка «в избранное».
// isFavorite хранится в App (общий список favorites), т.к. от него зависят счётчик в Header и localStorage.
// Здесь только отображение (♡ / ♥) и вызов onToggle — это «подъём состояния вверх» (lifting state up).
function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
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

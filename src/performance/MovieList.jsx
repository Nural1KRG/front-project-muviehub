import { useEffect } from "react";
import { perfLog } from "./perfUtils";

// Список карточек. Item — MovieItem (с memo) или MovieItemPlain (без memo), выбирает родитель.
function MovieList({ movies, Item, selectedIds, onToggle, label, quiet = false }) {
  // Без массива зависимостей: выполняется после каждого рендера списка и печатает, сколько карточек перерисовалось
  useEffect(() => {
    console.log(`[${label}] MovieItem перерисовано в этом обновлении: ${perfLog.itemRenders}`);
    perfLog.itemRenders = 0;
  });

  if (movies.length === 0) {
    return <p className="status">Фильмы не найдены. Измените запрос.</p>;
  }
  return (
    <ul className="perf-list">
      {movies.map((movie) => (
        <Item key={movie.id} movie={movie} isSelected={selectedIds.has(movie.id)} onToggle={onToggle} quiet={quiet} />
      ))}
    </ul>
  );
}
export default MovieList;

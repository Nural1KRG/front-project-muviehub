import { memo } from "react";
import { perfLog } from "./perfUtils";

// Карточка фильма. Получает от родителя объект movie и функцию onToggle.
function MovieItemBase({ movie, isSelected, onToggle, quiet = false }) {
  perfLog.itemRenders += 1;
  if (!quiet) {
    console.log("MovieItem render");
  }
  return (
    <li className="perf-item">
      <strong>{movie.title}</strong>
      <span className="perf-meta">{movie.genre} · ★ {movie.rating}</span>
      <span className="perf-meta">{movie.price === 0 ? "Бесплатно" : `$${movie.price.toFixed(2)}`}</span>
      <button className={isSelected ? "btn btn-secondary" : "btn btn-outline"} onClick={() => onToggle(movie, isSelected)}>
        {isSelected ? "♥ В избранном" : "♡ В избранное"}
      </button>
    </li>
  );
}

// С оптимизацией: React.memo пропускает рендер, если movie, isSelected и onToggle не изменились
export const MovieItem = memo(MovieItemBase);
// Без оптимизации: тот же компонент, но он перерисовывается при каждом рендере родителя
export const MovieItemPlain = MovieItemBase;

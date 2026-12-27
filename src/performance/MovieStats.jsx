import { useMemo } from "react";
import { computeStats } from "./perfUtils";

// Статистика по найденным фильмам.
// optimized=true  → useMemo: средние пересчитываются только при изменении списка movies.
// optimized=false → расчёт на каждом рендере (для сравнения).
function MovieStats({ movies, optimized, label }) {
  const memoStats = useMemo(
    () => (optimized ? computeStats(movies, `${label} MovieStats (useMemo)`) : null),
    [optimized, movies, label]
  );
  const stats = optimized ? memoStats : computeStats(movies, `${label} MovieStats (без useMemo)`);

  return (
    <div className="perf-stats">
      <span>Найдено: <strong>{stats.count}</strong></span>
      <span>Средняя цена: <strong>${stats.avgPrice.toFixed(2)}</strong></span>
      <span>Средний рейтинг: <strong>{stats.avgRating.toFixed(2)}</strong></span>
    </div>
  );
}
export default MovieStats;

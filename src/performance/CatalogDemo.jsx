import { useState, useMemo, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "./MovieList";
import { MovieItem, MovieItemPlain } from "./MovieItem";
import Counter from "./Counter";
import MovieStats from "./MovieStats";
import { filterAndSort, calculateSomething } from "./perfUtils";
import { useMovies } from "../context/MoviesContext";
import { useFavorites } from "../context/FavoritesContext";
import { categories } from "../data/movies";

const LABEL = "Каталог";

// Задания 1–8. «Родитель» (в учебном задании — App): хранит состояние и передаёт в MovieItem movie и функцию.
function CatalogDemo() {
  const { movies, loading } = useMovies();
  const { favorites, totalCount, addToFavorites, removeFromFavorites } = useFavorites();

  const [optimized, setOptimized] = useState(false); // false — «до» оптимизации, true — «после»
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating-desc");
  const [count, setCount] = useState(0);

  const handleOptimizedChange = (event) => {
    setOptimized(event.target.checked);
    console.log(`──────── Режим: ${event.target.checked ? "С ОПТИМИЗАЦИЕЙ" : "БЕЗ ОПТИМИЗАЦИИ"} ────────`);
  };

  // useMemo: фильтрация и сортировка пересчитываются только при смене movies, запроса, жанра или сортировки
  const memoFiltered = useMemo(
    () => (optimized ? filterAndSort(movies, { query, genre, sortBy }, LABEL) : null),
    [optimized, movies, query, genre, sortBy]
  );
  const filtered = optimized ? memoFiltered : filterAndSort(movies, { query, genre, sortBy }, LABEL);

  // useMemo: тяжёлый расчёт зависит только от списка filtered, а не от счётчика
  const memoHeavy = useMemo(() => (optimized ? calculateSomething(filtered) : null), [optimized, filtered]);
  const heavyResult = optimized ? memoHeavy : calculateSomething(filtered);

  // Множество id из избранного для быстрой проверки isSelected (меняется только при изменении избранного)
  const selectedIds = useMemo(() => new Set(favorites.map((m) => m.id)), [favorites]);

  // useCallback: функция создаётся один раз. addToFavorites и removeFromFavorites стабильны (см. FavoritesContext)
  const handleToggleMemo = useCallback(
    (movie, isSelected) => (isSelected ? removeFromFavorites(movie.id) : addToFavorites(movie)),
    [addToFavorites, removeFromFavorites]
  );
  // Без useCallback: новая функция при каждом рендере родителя, поэтому даже React.memo не помог бы
  const handleTogglePlain = (movie, isSelected) => (isSelected ? removeFromFavorites(movie.id) : addToFavorites(movie));

  return (
    <div className="perf-demo">
      <label className="perf-switch">
        <input type="checkbox" checked={optimized} onChange={handleOptimizedChange} />
        Оптимизация (React.memo + useCallback + useMemo): {optimized ? "включена" : "выключена"}
      </label>

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <label className="sort">
          <span>Жанр</span>
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c === "All" ? "Все жанры" : c}</option>
            ))}
          </select>
        </label>
        <label className="sort">
          <span>Сортировка</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating-desc">Рейтинг: от высокого к низкому</option>
            <option value="price-asc">Цена: от низкой к высокой</option>
            <option value="price-desc">Цена: от высокой к низкой</option>
          </select>
        </label>
      </div>

      <div className="perf-panel">
        <div className="perf-counter">
          <span>Счётчик (не влияет на список):</span>
          <Counter value={count} onChange={setCount} />
        </div>
        <span>В избранном: <strong>{totalCount}</strong></span>
        <span>Тяжёлый расчёт: <strong>{heavyResult}</strong></span>
      </div>

      <MovieStats movies={filtered} optimized={optimized} label={LABEL} />

      {loading ? (
        <p className="status"><span className="spinner" aria-hidden="true" />Loading movies...</p>
      ) : (
      <MovieList
        movies={filtered}
        Item={optimized ? MovieItem : MovieItemPlain}
        selectedIds={selectedIds}
        onToggle={optimized ? handleToggleMemo : handleTogglePlain}
        label={LABEL}
      />
      )}
    </div>
  );
}
export default CatalogDemo;

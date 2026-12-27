import { useState, useMemo, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "./MovieList";
import { MovieItem, MovieItemPlain } from "./MovieItem";
import Counter from "./Counter";
import MovieStats from "./MovieStats";
import { filterAndSort, generateMovies } from "./perfUtils";

const LABEL = "1000 фильмов";

// Добавляет или убирает id в копии множества (состояние нельзя менять напрямую)
const toggleId = (prev, id) => {
  const next = new Set(prev);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
};

// Задание 9. Те же компоненты, но 1000 фильмов. Выбор («избранное») хранится локально и не трогает настоящее избранное.
function BigListDemo() {
  const [allMovies] = useState(() => generateMovies(1000)); // создаётся один раз
  const [optimized, setOptimized] = useState(false);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating-desc");
  const [count, setCount] = useState(0);
  const [picked, setPicked] = useState(() => new Set());

  const handleOptimizedChange = (event) => {
    setOptimized(event.target.checked);
    console.log(`──────── 1000 фильмов. Режим: ${event.target.checked ? "С ОПТИМИЗАЦИЕЙ" : "БЕЗ ОПТИМИЗАЦИИ"} ────────`);
  };

  const memoVisible = useMemo(
    () => (optimized ? filterAndSort(allMovies, { query, sortBy }, LABEL) : null),
    [optimized, allMovies, query, sortBy]
  );
  const visible = optimized ? memoVisible : filterAndSort(allMovies, { query, sortBy }, LABEL);

  // Функциональное обновление не требует picked в зависимостях, поэтому useCallback с [] даёт одну ссылку навсегда
  const handleToggleMemo = useCallback((movie) => setPicked((prev) => toggleId(prev, movie.id)), []);
  const handleTogglePlain = (movie) => setPicked((prev) => toggleId(prev, movie.id));

  return (
    <div className="perf-demo">
      <label className="perf-switch">
        <input type="checkbox" checked={optimized} onChange={handleOptimizedChange} />
        Оптимизация (React.memo + useCallback + useMemo): {optimized ? "включена" : "выключена"}
      </label>

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <label className="sort">
          <span>Сортировка</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating-desc">Рейтинг: от высокого к низкому</option>
            <option value="price-asc">Цена: от низкой к высокой</option>
            <option value="price-desc">Цена: от высокой к низкой</option>
            <option value="title-asc">Название: А → Я</option>
          </select>
        </label>
      </div>

      <div className="perf-panel">
        <div className="perf-counter">
          <span>Счётчик (не влияет на список):</span>
          <Counter value={count} onChange={setCount} />
        </div>
        <span>Выбрано: <strong>{picked.size}</strong></span>
      </div>

      <MovieStats movies={visible} optimized={optimized} label={LABEL} />

      <MovieList
        movies={visible}
        Item={optimized ? MovieItem : MovieItemPlain}
        selectedIds={picked}
        onToggle={optimized ? handleToggleMemo : handleTogglePlain}
        label={LABEL}
        quiet
      />
    </div>
  );
}
export default BigListDemo;

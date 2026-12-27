import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import CategoryFilter from "../components/CategoryFilter";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import Button from "../components/Button";
import { useMovies } from "../context/MoviesContext";
import { categories } from "../data/movies";

const PAGE_SIZE = 6;
const DEFAULT_SORT = "rating";

const comparators = {
  rating: (a, b) => b.rating - a.rating,
  "rating-asc": (a, b) => a.rating - b.rating,
  year: (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
  title: (a, b) => a.title.localeCompare(b.title),
  "title-desc": (a, b) => b.title.localeCompare(a.title),
};

// Каталог. Источник истины для фильтров — URL: /movies?search=inter&category=Sci-Fi&sort=title&page=2
// Поэтому категория, сортировка и страница не хранятся в useState — они вычисляются из searchParams.
// Исключение — текст в поле поиска: он нужен сразу (пока пользователь печатает), а в URL попадает с задержкой 500 мс.
function MoviesPage() {
  const { movies, loading } = useMovies();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const categoryParam = searchParams.get("category");
  const selectedCategory = categories.includes(categoryParam) ? categoryParam : "All";
  const sortParam = searchParams.get("sort");
  const sortBy = Object.hasOwn(comparators, sortParam) ? sortParam : DEFAULT_SORT;
  const requestedPage = parseInt(searchParams.get("page"), 10) || 1;

  // Меняет только указанные параметры, остальные сохраняет; пустое значение удаляет параметр из URL
  const updateParams = (changes, options) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(changes).forEach(([key, value]) => {
        if (value === "") next.delete(key);
        else next.set(key, value);
      });
      return next;
    }, options);
  };

  // Текст в поле ввода. Если URL изменился снаружи (кнопка «Назад», открытая ссылка) — подтягиваем его в поле
  const [searchInput, setSearchInput] = useState(urlSearch);
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  // Debounce: через 500 мс после последнего символа записываем запрос в URL. Cleanup — clearTimeout
  useEffect(() => {
    const timer = setTimeout(() => {
      const query = searchInput.trim();
      if (query !== urlSearch.trim()) {
        updateParams({ search: query, page: "" }, { replace: true });
      }
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const filtered = useMemo(() => {
    const query = urlSearch.trim().toLowerCase();
    return movies
      .filter((m) => (selectedCategory === "All" || m.genre === selectedCategory) && m.title.toLowerCase().includes(query))
      .sort(comparators[sortBy]);
  }, [movies, urlSearch, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Lab 4: заголовок вкладки по категории и прокрутка вверх при смене страницы
  useEffect(() => {
    document.title = `MovieHub — ${selectedCategory === "All" ? "All Movies" : selectedCategory}`;
  }, [selectedCategory]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader title="Movies" subtitle="Найдите фильм по названию, жанру или рейтингу" align="left" />
        <div className="toolbar">
          <SearchBar value={searchInput} onChange={setSearchInput} />
          <SortDropdown value={sortBy} onChange={(v) => updateParams({ sort: v === DEFAULT_SORT ? "" : v, page: "" })} />
        </div>
        <CategoryFilter
          categories={categories}
          activeCategory={selectedCategory}
          onSelect={(c) => updateParams({ category: c === "All" ? "" : c, page: "" })}
        />

        {loading ? (
          <p className="status"><span className="spinner" aria-hidden="true" />Loading movies...</p>
        ) : pageItems.length === 0 ? (
          <div className="empty-page">
            <p>Ничего не найдено. Измените запрос или жанр.</p>
            <Button text="Сбросить фильтры" variant="outline" onClick={() => setSearchParams({})} />
          </div>
        ) : (
          <div className="grid">
            {pageItems.map((movie) => <MovieCard key={movie.id} {...movie} />)}
          </div>
        )}

        {!loading && filtered.length > PAGE_SIZE && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => updateParams({ page: p === 1 ? "" : String(p) })}
          />
        )}
      </section>
    </Container>
  );
}
export default MoviesPage;

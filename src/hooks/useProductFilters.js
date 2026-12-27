import { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import useDebounce from "./useDebounce";
import { categories } from "../data/movies";
import { filterProducts, sortProducts, paginate, isValidSort, DEFAULT_SORT } from "../utils/products";

// Поиск, жанр, сортировка и страница каталога. Источник истины — URL:
//   /products?search=inter&category=Sci-Fi&sort=title&page=2
// Поэтому жанр, сортировка и страница не хранятся в useState — они вычисляются из searchParams.
// Исключение — текст в поле поиска: он нужен сразу (пока пользователь печатает), а в URL попадает с задержкой 500 мс.
function useProductFilters(products) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const categoryParam = searchParams.get("category");
  const category = categories.includes(categoryParam) ? categoryParam : "All";
  const sortParam = searchParams.get("sort");
  const sortBy = isValidSort(sortParam) ? sortParam : DEFAULT_SORT;
  const requestedPage = parseInt(searchParams.get("page"), 10) || 1;

  // Меняет только указанные параметры, остальные сохраняет; пустое значение удаляет параметр из URL
  const updateParams = useCallback(
    (changes, options) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          if (value === "") next.delete(key);
          else next.set(key, value);
        });
        return next;
      }, options);
    },
    [setSearchParams]
  );

  // Текст в поле ввода. Если URL изменился снаружи (кнопка «Назад», открытая ссылка) — подтягиваем его в поле
  const [searchInput, setSearchInput] = useState(urlSearch);
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  // Debounce: через 500 мс после последнего символа записываем запрос в URL
  const debouncedSearch = useDebounce(searchInput, 500);
  useEffect(() => {
    const query = debouncedSearch.trim();
    if (query !== urlSearch.trim()) {
      updateParams({ search: query, page: "" }, { replace: true });
    }
    // urlSearch намеренно не в зависимостях: запись в URL нужна только когда изменилось значение после паузы
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const filtered = useMemo(
    () => sortProducts(filterProducts(products, { search: urlSearch, genre: category }), sortBy),
    [products, urlSearch, category, sortBy]
  );
  const { items, currentPage, totalPages } = useMemo(() => paginate(filtered, requestedPage), [filtered, requestedPage]);

  return {
    searchInput,
    setSearchInput,
    category,
    sortBy,
    page: currentPage,
    totalPages,
    filtered, // все найденные фильмы (для статистики)
    items, // фильмы текущей страницы
    setCategory: (value) => updateParams({ category: value === "All" ? "" : value, page: "" }),
    setSort: (value) => updateParams({ sort: value === DEFAULT_SORT ? "" : value, page: "" }),
    setPage: (value) => updateParams({ page: value === 1 ? "" : String(value) }),
    reset: () => setSearchParams({}),
  };
}
export default useProductFilters;

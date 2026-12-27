// Чистые функции для каталога: поиск, фильтр по жанру, сортировка и разбиение на страницы

export const PAGE_SIZE = 6;
export const DEFAULT_SORT = "rating";

export const sortOptions = [
  { value: "rating", label: "Рейтинг: от высокого к низкому" },
  { value: "rating-asc", label: "Рейтинг: от низкого к высокому" },
  { value: "year", label: "Год: сначала новые" },
  { value: "year-asc", label: "Год: сначала старые" },
  { value: "price", label: "Цена: от низкой к высокой" },
  { value: "price-desc", label: "Цена: от высокой к низкой" },
  { value: "title", label: "Название: А → Я" },
  { value: "title-desc", label: "Название: Я → А" },
];

const comparators = {
  rating: (a, b) => b.rating - a.rating,
  "rating-asc": (a, b) => a.rating - b.rating,
  year: (a, b) => b.year - a.year,
  "year-asc": (a, b) => a.year - b.year,
  price: (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  title: (a, b) => a.title.localeCompare(b.title),
  "title-desc": (a, b) => b.title.localeCompare(a.title),
};

export function isValidSort(value) {
  return Object.hasOwn(comparators, value);
}

export function filterProducts(products, { search = "", genre = "All" }) {
  const query = search.trim().toLowerCase();
  return products.filter(
    (p) => (genre === "All" || p.genre === genre) && p.title.toLowerCase().includes(query)
  );
}

// Возвращает новый массив: исходный список не меняется
export function sortProducts(products, sortBy = DEFAULT_SORT) {
  return [...products].sort(comparators[sortBy] ?? comparators[DEFAULT_SORT]);
}

export function paginate(items, page, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), currentPage, totalPages };
}

export function getTopRated(products, count = 3) {
  return sortProducts(products, "rating").slice(0, count);
}

export function calculateStats(products) {
  if (products.length === 0) return { count: 0, avgPrice: 0, avgRating: 0 };
  const sum = (field) => products.reduce((total, p) => total + p[field], 0);
  return { count: products.length, avgPrice: sum("price") / products.length, avgRating: sum("rating") / products.length };
}

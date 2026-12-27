// Общие функции демонстрации оптимизации (страница /performance)

// Счётчик отрисовок MovieItem между двумя обновлениями списка (его печатает и обнуляет MovieList).
// В демо на 1000 фильмов построчные логи MovieItem отключены (prop quiet): вместо 1000 строк
// за один рендер выводится одна итоговая строка из MovieList.
export const perfLog = { itemRenders: 0 };

// Поиск по названию, фильтр по жанру и сортировка. Лог показывает, когда расчёт реально запускается.
export function filterAndSort(movies, { query, genre = "All", sortBy }, label) {
  console.log(`[${label}] фильтрация и сортировка (${movies.length} фильмов)`);
  const q = query.trim().toLowerCase();
  const result = movies.filter(
    (m) => (genre === "All" || m.genre === genre) && m.title.toLowerCase().includes(q)
  );
  const comparators = {
    "rating-desc": (a, b) => b.rating - a.rating,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "title-asc": (a, b) => a.title.localeCompare(b.title),
  };
  return result.sort(comparators[sortBy]); // filter() вернул новый массив, исходный не меняется
}

// Искусственно тяжёлый расчёт: заметно тормозит интерфейс, если выполняется на каждом рендере
export function calculateSomething(movies) {
  console.log("calculateSomething: тяжёлый расчёт запущен");
  let acc = 0;
  for (let i = 0; i < 1500000; i++) {
    acc += Math.sqrt(i) * Math.sin(i);
  }
  return Math.round(Math.abs(acc)) % 1000 + movies.length;
}

// Средние значения цены и рейтинга
export function computeStats(movies, label) {
  console.log(`${label}: расчёт средних значений (${movies.length} фильмов)`);
  if (movies.length === 0) {
    return { count: 0, avgPrice: 0, avgRating: 0 };
  }
  const totalPrice = movies.reduce((sum, m) => sum + m.price, 0);
  const totalRating = movies.reduce((sum, m) => sum + m.rating, 0);
  return { count: movies.length, avgPrice: totalPrice / movies.length, avgRating: totalRating / movies.length };
}

// Детерминированная генерация N фильмов для демо на 1000 элементов (повторяемый результат при каждом запуске)
const adjectives = ["Silent", "Last", "Hidden", "Golden", "Dark", "Broken", "Endless", "Lost", "Crimson", "Electric"];
const nouns = ["Horizon", "Witness", "Garden", "Signal", "Harbor", "Empire", "Echo", "Voyage", "Shadow", "Legend"];
const genres = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi"];

export function generateMovies(count) {
  let seed = 42;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `${adjectives[Math.floor(random() * adjectives.length)]} ${nouns[Math.floor(random() * nouns.length)]} ${i + 1}`,
    genre: genres[Math.floor(random() * genres.length)],
    price: Math.round(random() * 500) / 100,
    rating: Math.round((2.5 + random() * 2.5) * 10) / 10,
  }));
}

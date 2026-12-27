import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MovieOfTheDay from "./components/MovieOfTheDay";
import Container from "./components/Container";
import SectionHeader from "./components/SectionHeader";
import SearchBar from "./components/SearchBar";
import SortDropdown from "./components/SortDropdown";
import CategoryFilter from "./components/CategoryFilter";
import MovieCard from "./components/MovieCard";
import Pagination from "./components/Pagination";
import StatCard from "./components/StatCard";
import TestimonialCard from "./components/TestimonialCard";
import Modal from "./components/Modal";
import RatingStars from "./components/RatingStars";
import Badge from "./components/Badge";
import Toast from "./components/Toast";
import ScrollProgress from "./components/ScrollProgress";
import Footer from "./components/Footer";
import { movies as moviesData, categories, stats, socialLinks, genreColors } from "./data/movies";
import { reviews } from "./data/reviews";

const PAGE_SIZE = 6;       // фильмов на одной странице
const LOADING_DELAY = 800; // имитация медленной сети, мс

// Сортировка: "rating-desc" → поле rating, по убыванию
function sortMovies(list, sortBy) {
  const [field, direction] = sortBy.split("-");
  const sign = direction === "asc" ? 1 : -1;
  return [...list].sort((a, b) =>
    field === "title" ? sign * a.title.localeCompare(b.title) : sign * (a[field] - b[field])
  );
}

function App() {
  // ───────────── LAB 3 · useState ─────────────
  // 1. Тема: хранит true/false; по кнопке в Header переключается, меняется CSS-класс .app / .app dark
  const [isDarkMode, setIsDarkMode] = useState(false);
  // 2. Модальное окно: isModalOpen — открыто ли, selectedMovie — какой фильм показать
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  // 3. Поиск: текст из input; при изменении (через 500 мс, см. debounce) фильтруется список
  const [searchQuery, setSearchQuery] = useState("");
  // 4. Категория: выбранный жанр; подсвечивается кнопка и фильтруются фильмы
  const [selectedCategory, setSelectedCategory] = useState("All");
  // 5. Страница: номер текущей страницы пагинации
  const [currentPage, setCurrentPage] = useState(1);
  // 8. Сортировка: выбранный вариант в SortDropdown
  const [sortBy, setSortBy] = useState("rating-desc");
  // 7. Избранное: массив id фильмов. Общее состояние на уровне App — от него зависят счётчик в Header и все карточки
  const [favorites, setFavorites] = useState([]);

  // ───────────── LAB 4 · состояния для эффектов ─────────────
  const [movies, setMovies] = useState([]);                    // список, загруженный в useEffect
  const [loading, setLoading] = useState(true);                // показывать «Loading movies...»
  const [favoritesLoaded, setFavoritesLoaded] = useState(false); // прочитан ли localStorage (чтобы не затереть его пустым списком)
  const [debouncedQuery, setDebouncedQuery] = useState("");    // поисковый запрос после паузы 500 мс
  const [view, setView] = useState({ items: [], totalPages: 1, totalFound: 0 }); // что показывать на текущей странице
  const [toast, setToast] = useState(null);                    // { id, message } или null

  // ───────────── LAB 4 · useEffect ─────────────

  // 15. Системная тема. Запуск: один раз. Делает: берёт тему ОС и следит за её сменой. Deps: []. Cleanup: removeEventListener
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(media.matches);
    const handleChange = (event) => setIsDarkMode(event.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // 1 + 13. Первичная загрузка фильмов. Запуск: один раз. Делает: fetch + задержка 800 мс, затем setMovies/setLoading.
  // Deps: []. Cleanup: controller.abort() отменяет незавершённый запрос, clearTimeout — отложенное обновление
  useEffect(() => {
    const controller = new AbortController();
    let timer;
    fetch("/movies.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Bad response");
        return response.json();
      })
      .catch((error) => {
        if (error.name === "AbortError") throw error; // отмена — не ошибка загрузки
        return moviesData; // запасной вариант: данные из movies.js
      })
      .then((data) => {
        timer = setTimeout(() => {
          setMovies(data);
          setLoading(false);
        }, LOADING_DELAY);
      })
      .catch(() => {}); // сюда попадает только AbortError
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  // 3. Загрузка избранного из localStorage. Запуск: один раз. Deps: []. Cleanup: нет
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites"));
      if (Array.isArray(saved)) {
        setFavorites(saved);
      }
    } catch (error) {
      // повреждённые данные игнорируем
    }
    setFavoritesLoaded(true);
  }, []);

  // 2. Сохранение избранного. Запуск: при каждом изменении favorites (после того как загрузка из localStorage прошла).
  // Без проверки favoritesLoaded первый запуск записал бы пустой массив поверх сохранённых данных. Cleanup: нет
  useEffect(() => {
    if (!favoritesLoaded) return;
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites, favoritesLoaded]);

  // 4. document.title. Запуск: при смене категории. Deps: [selectedCategory]. Cleanup: нет
  useEffect(() => {
    document.title = `MovieHub — ${selectedCategory === "All" ? "All Movies" : selectedCategory}`;
  }, [selectedCategory]);

  // 5. Debounce поиска. Запуск: при каждом изменении текста; ждёт 500 мс и только потом применяет запрос.
  // Cleanup: clearTimeout — если пользователь продолжил печатать, предыдущий таймер отменяется
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim().toLowerCase());
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 9. Обновление отображаемого списка. Запуск: при смене категории/страницы (и поиска/сортировки/загрузки данных).
  // Делает: фильтрует → сортирует → вырезает текущую страницу. Cleanup: нет (вычисление синхронное)
  useEffect(() => {
    const filtered = movies.filter(
      (movie) =>
        (selectedCategory === "All" || movie.genre === selectedCategory) &&
        movie.title.toLowerCase().includes(debouncedQuery)
    );
    const sorted = sortMovies(filtered, sortBy);
    const start = (currentPage - 1) * PAGE_SIZE;
    setView({
      items: sorted.slice(start, start + PAGE_SIZE),
      totalPages: Math.max(1, Math.ceil(sorted.length / PAGE_SIZE)),
      totalFound: sorted.length,
    });
  }, [movies, selectedCategory, debouncedQuery, sortBy, currentPage]);

  // 10. Прокрутка вверх при смене страницы. Deps: [currentPage]. Cleanup: нет
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // 12. Toast. Запуск: когда появилось новое уведомление; через 3 секунды скрывает его. Deps: [toast]. Cleanup: clearTimeout
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // ───────────── Обработчики ─────────────
  const openModal = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const handleToggleFavorite = (movie) => {
    const isAdded = favorites.includes(movie.id);
    setFavorites(isAdded ? favorites.filter((id) => id !== movie.id) : [...favorites, movie.id]);
    setToast({ id: Date.now(), message: isAdded ? "Movie removed from favorites" : "Movie added to favorites" });
  };

  // При смене категории / сортировки возвращаемся на 1-ю страницу
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };
  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const trending = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const movieOfTheDay = trending[0];

  const renderCard = (movie) => (
    <MovieCard
      key={movie.id}
      {...movie}
      isFavorite={favorites.includes(movie.id)}
      onToggleFavorite={() => handleToggleFavorite(movie)}
      onDetails={() => openModal(movie)}
    />
  );

  return (
    <div className={isDarkMode ? "app dark" : "app"}>
      <ScrollProgress />
      <Header isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode(!isDarkMode)} favoritesCount={favorites.length} />

      <HeroSection
        heading="Discover Your Next Favorite Movie"
        subheading="Тысячи фильмов в одном месте: от научной фантастики до ужасов."
        buttonText="Explore Movies"
        onButtonClick={() => document.getElementById("movies").scrollIntoView({ behavior: "smooth" })}
      />

      <Container maxWidth="1200px">
        {movieOfTheDay && (
          <MovieOfTheDay movie={movieOfTheDay} onDetails={() => openModal(movieOfTheDay)} />
        )}

        <section id="movies">
          <SectionHeader title="Popular Movies" subtitle="Найдите фильм по названию, жанру или рейтингу" align="left" />
          <div className="toolbar">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <SortDropdown value={sortBy} onChange={handleSortChange} />
          </div>
          <CategoryFilter categories={categories} activeCategory={selectedCategory} onSelect={handleSelectCategory} />

          {loading ? (
            <p className="status"><span className="spinner" aria-hidden="true" />Loading movies...</p>
          ) : view.items.length === 0 ? (
            <p className="status">Ничего не найдено. Измените запрос или жанр.</p>
          ) : (
            <div className="grid">{view.items.map(renderCard)}</div>
          )}

          {!loading && view.totalFound > PAGE_SIZE && (
            <Pagination currentPage={currentPage} totalPages={view.totalPages} onPageChange={setCurrentPage} />
          )}
        </section>

        {!loading && (
          <section>
            <SectionHeader title="Trending Now" subtitle="Три фильма с самым высоким рейтингом" align="left" />
            <div className="grid">{trending.map(renderCard)}</div>
          </section>
        )}

        <section>
          <SectionHeader title="Movie Statistics" subtitle="MovieHub в цифрах" align="center" />
          <div className="stats">
            {stats.map((s) => (
              <StatCard key={s.id} title={s.title} value={s.value} change={s.change} isPositive={s.isPositive} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Customer Reviews" subtitle="Что говорят зрители" align="center" />
          <div className="grid">
            {reviews.map((r) => (
              <TestimonialCard key={r.id} authorName={r.authorName} authorRole={r.authorRole} avatar={r.avatar} text={r.text} date={r.date} />
            ))}
          </div>
        </section>
      </Container>

      <Modal isOpen={isModalOpen} title={selectedMovie?.title} onClose={closeModal}>
        {selectedMovie && (
          <div className="modal-info">
            <img src={selectedMovie.imageUrl} alt={selectedMovie.title} />
            <div>
              <Badge label={selectedMovie.genre} colorScheme={genreColors[selectedMovie.genre] || "green"} />
              <p className="year">{selectedMovie.year}</p>
              <p>{selectedMovie.description}</p>
              <RatingStars score={selectedMovie.rating} reviewsCount={selectedMovie.reviewsCount} />
            </div>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast.message} />}

      <Footer copyrightText="© 2026 MovieHub. Учебный проект." socialLinks={socialLinks} />
    </div>
  );
}
export default App;

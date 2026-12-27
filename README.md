# MovieHub (Lab 2 → … → Homework 14)

Учебный онлайн-кинотеатр на React. Проект развивался по лабораторным и домашним работам (Lab 2 → Homework 14); итоговая версия объединяет все части в одно приложение: каталог фильмов, детали, избранное, корзина с оформлением заказа, регистрация и вход, личный кабинет.

## Стек технологий
- React 18 (функциональные компоненты, хуки, Context API, `useReducer`)
- React Router v6
- Vite 5
- Обычные JavaScript / JSX / CSS
- Vitest + React Testing Library + jest-dom + user-event (jsdom)

## Запуск
```
npm install && npm run dev   # http://localhost:5173
npm run build                # production-сборка
npm test                     # тесты (разовый прогон)
```
Нужен Node.js 18+ и интернет (постеры с picsum.photos). Перед `dev` и `build` создаётся `public/movies.json` из `src/data/movies.js` — это «API» каталога.

## Страницы
| URL | Страница |
|---|---|
| `/` | Главная: Hero, фильм дня, Trending, статистика, отзывы |
| `/products` | Каталог: поиск, жанр, сортировка, пагинация |
| `/products/:id` | Детали фильма (вкладки, кнопка «Назад») |
| `/favorites` | Избранное |
| `/cart` | Корзина и оформление заказа |
| `/profile` | Профиль (только для вошедших) |
| `/profile/orders`, `/profile/settings` | Заказы и настройки (вложенные маршруты) |
| `/login`, `/register` | Вход и регистрация |
| `/about` | О проекте (FAQ) |
| `*` | Страница 404 |

## Что реализовано по частям

**Lab 2 — Props.** 15 компонентов с Props: Button, Badge, Logo, Container, SectionHeader, RatingStars, StatCard, TestimonialCard, UserProfile, Modal, Navigation, CategoryFilter, Footer, HeroSection, карточка фильма. Использованы `.map()`, `children`, условный рендеринг, функции, объекты и массивы в Props, деструктуризация.

**Lab 3 — useState.** Тема, окно фильма, поиск, жанр, страница, количество билетов, избранное, сортировка. Новые компоненты: SearchBar, Pagination, QuantitySelector, FavoriteButton.

**Lab 4 — useEffect.** Загрузка данных с `AbortController`, debounce поиска, `document.title`, таймер «Фильма дня», resize, Escape и клик вне окна, прогресс прокрутки, toast, системная тема. Везде есть cleanup.

**Homework 5 — Context API.** `ThemeContext`, `AuthContext`, `FavoritesContext` с сохранением в localStorage.

**Homework 6 — React Router.** `Routes`, `NavLink`, `useParams`, `useNavigate`, `useSearchParams` (фильтры в URL), `Outlet`, `ProtectedRoute`, страница 404.

**Homework 8 — формы.** Controlled-формы регистрации и входа: input, select, radio, checkbox, textarea, валидация, ошибки, сброс. Аккаунты в localStorage, пароль хранится только как PBKDF2-хеш (учебная имитация), при неверных данных — «Неверный email или пароль».

**Homework 9 — оптимизация.** `React.memo` (ProductCard), `useMemo` (статистика каталога, итоги корзины), `useCallback` (стабильные обработчики в контекстах).

**Homework 10 — хуки и API.** `useFetch` (загрузка, ошибка, повтор, отмена запроса), `useDebounce`, запросы собраны в `services/api.js`.

**Homework 11 — тесты.** Vitest + React Testing Library, конфигурация в `vitest.config.js`.

**Homework 12 — паттерны компонентов.** Составные компоненты (compound components): Tabs на странице фильма и Accordion в «О проекте».

**Homework 13 — расширенные формы.** Переиспользуемые Input и Select (`forwardRef`, label, error), формы регистрации и настроек построены на них.

**Homework 14 — интеграция.** Всё объединено в одно приложение: общий `MainLayout`, `CartContext` на `useReducer`, общее избранное, защищённый профиль с вложенными маршрутами, состояния loading / error / empty, 59 тестов. Страницы демонстраций старых заданий удалены, их функциональность встроена в приложение.

## Структура `src/`
`components/` (common, layout, product, cart, auth, home) · `pages/` · `routes/` · `context/` · `hooks/` · `services/` · `utils/` · `data/` · `tests/`

## Примечания
- Каталог читает статический `movies.json`, а не настоящий сервер.
- Меню изменено по заданию: Главная, Фильмы, Избранное, Корзина, О проекте.

## Подробно: Lab 2–4 (исходное описание)
> **Примечание (Homework 14):** в итоговой версии состояние из `App.jsx` перенесено в контексты и хуки (`context/`, `hooks/`), `SortDropdown` заменён общим `Select`, компоненты разложены по папкам `components/*`. Таблицы ниже описывают исходные работы Lab 3 и Lab 4.

- **Lab 2 (Props)** — все 15 компонентов сохранены, их Props не менялись (добавлены только новые необязательные).
- **Lab 3 (useState)** — состояния в `App.jsx`, `MovieCard.jsx`; новые компоненты: SearchBar, SortDropdown, Pagination, QuantitySelector, FavoriteButton.
- **Lab 4 (useEffect)** — эффекты в `App.jsx`, `Header.jsx`, `Modal.jsx`, `MovieOfTheDay.jsx`, `ScrollProgress.jsx`; новые: Toast, ScrollProgress, MovieOfTheDay.

Изменены: `App.jsx`, `App.css`, `MovieCard.jsx`, `Modal.jsx`, `data/movies.js` (+12 фильмов, `genreColors`), `package.json`.
Новые: `Header.jsx` (был внутри App), `SearchBar`, `SortDropdown`, `Pagination`, `QuantitySelector`, `FavoriteButton`, `Toast`, `ScrollProgress`, `MovieOfTheDay`, `scripts/export-movies.mjs`.

### useState (Lab 3)
| № | Состояние | Где | Что хранит → что меняется на экране |
|---|---|---|---|
| 1 | `isDarkMode` | App | true/false → класс `app dark`, текст кнопки 🌙/☀️ |
| 2 | `isModalOpen`, `selectedMovie` | App | открыто ли окно и какой фильм → показывается Modal |
| 3 | `searchQuery` | App → SearchBar | текст поиска → фильтрация по названию |
| 4 | `selectedCategory` | App → CategoryFilter | жанр → подсветка кнопки, фильтрация |
| 5 | `currentPage` | App → Pagination | номер страницы → 6 фильмов этой страницы |
| 6 | `quantity` | MovieCard → QuantitySelector | число билетов (≥ 1) → итоговая цена |
| 7 | `favorites` (массив id) | App → FavoriteButton, Header | избранное → ♡/♥ и счётчик в Header |
| 8 | `sortBy` | App → SortDropdown | вариант сортировки → порядок карточек |

Отличие от текста задания: `isFavorite` и `searchQuery` не лежат внутри самих FavoriteButton / SearchBar, а подняты в App (lifting state up), потому что их значения нужны другим компонентам (счётчик, localStorage, фильтрация). Компоненты получают значение и функцию через Props.

### useEffect (Lab 4)
| № | Эффект | Где | Зависимости | Cleanup |
|---|---|---|---|---|
| 1 | Первичная загрузка (fetch + задержка 800 мс) | App | `[]` | да: `abort()` + `clearTimeout` |
| 2 | Сохранение favorites | App | `[favorites, favoritesLoaded]` | нет |
| 3 | Загрузка favorites | App | `[]` | нет |
| 4 | document.title | App | `[selectedCategory]` | нет |
| 5 | Debounce поиска 500 мс | App | `[searchQuery]` | `clearTimeout` |
| 6 | Countdown 09:59 | MovieOfTheDay | `[]` | `clearInterval` |
| 7 | Resize (<768 → мобильное меню) | Header | `[]` | `removeEventListener` |
| 8 | Click outside | Modal | `[isOpen, onClose]` | `removeEventListener` + `clearTimeout` |
| 9 | Пересчёт списка (фильтр/сортировка/страница) | App | `[movies, selectedCategory, debouncedQuery, sortBy, currentPage]` | нет (синхронно) |
| 10 | Scroll to top | App | `[currentPage]` | нет |
| 11 | Escape | Modal | `[isOpen, onClose]` | `removeEventListener` |
| 12 | Toast на 3 с | App | `[toast]` | `clearTimeout` |
| 13 | AbortController | App (эффект №1) | `[]` | `controller.abort()` |
| 14 | Scroll progress | ScrollProgress | `[]` | `removeEventListener` |
| 15 | Системная тема (matchMedia) | App | `[]` | `removeEventListener` |

**Зачем AbortController:** если запрос ещё не завершён, а компонент размонтирован (или пользователь быстро сменил фильтр, и нужен новый запрос), старый ответ мог бы прийти позже и перезаписать state неактуальными данными. `abort()` отменяет такой запрос. Здесь запрос один при старте, но принцип тот же.

**Подводные камни, которые обработаны:** (а) сохранение favorites не должно срабатывать до загрузки из localStorage — иначе первый запуск затрёт сохранённые данные пустым списком (флаг `favoritesLoaded`); (б) клик, открывший Modal, не должен сразу закрыть его через `document`-listener (регистрация через `setTimeout(0)`); (в) каждому toast даётся уникальный `id`, чтобы повторное добавление перезапускало 3-секундный таймер.

**Как проверить на защите:** поиск `inter` (результат через ~0,5 с); смена жанра меняет заголовок вкладки; ♥ → счётчик, toast, перезагрузка страницы (favorites остались); Esc / клик мимо / ✕ закрывают окно; сузить окно <768 px → меню ☰; переключить тему ОС.

## Подробно: Homework 5 — Context API
`src/context/`: `ThemeContext.jsx` (`useTheme`: theme, isDarkMode, toggleTheme; localStorage `theme`; без выбора — системная тема), `AuthContext.jsx` (`useAuth`: user, isAuthenticated, login, logout; localStorage `user`), `FavoritesContext.jsx` (`useFavorites`: favorites, totalCount, addToFavorites, removeFromFavorites, clearFavorites, isFavorite; localStorage `favorites`). Провайдеры подключены в `main.jsx`. Header и MovieCard читают контексты напрямую; состояние темы и избранного убрано из App. Новый компонент: `LoginForm.jsx` (окно входа в Header).

## Подробно: Homework 6 — React Router
> **Примечание (Homework 14):** адреса изменились: `/movies` → `/products`, `/movie/:id` → `/products/:id`; `/profile/favorites` заменён на `/profile/orders` и `/profile/settings`; `layouts/MainLayout.jsx` → `components/layout/MainLayout.jsx`. Актуальная таблица маршрутов — выше.

`npm install` подтянет `react-router-dom` (v6). `BrowserRouter` подключён один раз в `main.jsx`.

| URL | Страница | Примечание |
|---|---|---|
| `/` | HomePage | Hero (кнопка → `useNavigate("/movies")`), Фильм дня, Trending, статистика, отзывы |
| `/movies` | MoviesPage | поиск, жанр, сортировка и страница хранятся в URL: `/movies?search=inter&category=Sci-Fi&sort=title&page=2` |
| `/movie/:id` | MovieDetailsPage | `useParams`; несуществующий id → сообщение «Фильм не найден» |
| `/favorites` | FavoritesPage | избранное из FavoritesContext |
| `/about` | AboutPage | |
| `/login` | LoginPage | после `login()` → `navigate(from)` (страница, куда не пустил ProtectedRoute, иначе `/movies`) |
| `/profile`, `/profile/favorites` | ProfilePage + `<Outlet/>` | **защищены** `ProtectedRoute` (гость → `/login`) |
| `*` | NotFoundPage | последний маршрут |

`layouts/MainLayout.jsx` = Header + `<Outlet/>` + Footer (+ Toast, ScrollProgress, класс темы). Меню — `NavLink` (активный пункт подчёркнут), карточка фильма — `Link`. Список фильмов теперь в `context/MoviesContext.jsx` (загрузка из Lab 4 перенесена из App). Логин-модалка из Header заменена страницей `/login`; `Modal` остался для быстрого просмотра «Фильма дня» на главной.

## Подробно: Homework 9 — оптимизация
> **Примечание (Homework 14):** отдельная демо-страница `/performance` удалена; приёмы (`React.memo`, `useMemo`, `useCallback`) применены в самом приложении: `ProductCard`, `ProductStats`, контексты. Ниже — исходное описание демонстрации.

Файлы: `src/pages/PerformancePage.jsx`, `src/performance/` (CatalogDemo = «App» каталога, MovieList, MovieItem, Counter, MovieStats, BigListDemo, perfUtils), поиск — существующий `SearchBar`.
Как показать на защите (открыть консоль F12, `npm run dev`):
1. **React.memo** — вкладка «Каталог фильмов». Выключенная оптимизация: нажмите «+» у счётчика → в консоли 22 раза `MovieItem render`. Включите оптимизацию, снова «+» → `MovieItem` не выводится (0 перерисовок).
2. **useCallback** — в режиме с оптимизацией нажмите «♡ В избранное»: перерисовывается только эта карточка, остальные пропускаются, т.к. `onToggle` не пересоздаётся (без useCallback новая функция делает memo бесполезным).
3. **useMemo** — «+» у счётчика: без оптимизации в консоли каждый раз «фильтрация…», «расчёт средних…», «calculateSomething…»; с оптимизацией — ничего. Смена поиска/жанра/сортировки пересчитывает всё корректно.
4. **1000 фильмов** — вкладка «1000 фильмов»: без оптимизации «+» перерисовывает 1000 карточек и заметно тормозит; с оптимизацией — мгновенно, в консоли `перерисовано: 0`.

## Подробно: Homework 11 — тесты
> **Примечание (Homework 14):** страница `/tasks` и `src/task-manager/` убраны; тесты теперь лежат в `src/tests/` и проверяют само приложение (запуск: `npm test`). Ниже — исходное описание.

Запуск: `npm install`, затем `npm test` (разовый прогон) или `npm run test:watch`. Task Manager в браузере: `/tasks`.
Файлы: `src/task-manager/` (App, TaskForm, TaskList, TaskItem, TaskFilter и тесты `*.test.jsx`), `src/pages/UsersPage.test.jsx`, `src/pages/TasksPage.jsx`, `src/test/setup.js`, `vitest.config.js`.

---
# Подготовка к Lab 2 (Props)

**Props** — входные данные компонента, передаются от родителя как атрибуты: `<MovieCard title="..." />`. Только для чтения.
**Зачем:** один компонент можно переиспользовать с разными данными (6 фильмов — один MovieCard).
**Props vs State:** Props приходят снаружи и неизменяемы; State (`useState`) живёт внутри компонента, меняется и перерисовывает его. В App: `activeCategory` и `selectedMovie` — State; он же передаётся вниз как Props.

| Что | Где |
|---|---|
| `.map()` | Navigation (navItems), App (movies, trending, stats, reviews), CategoryFilter (categories), Footer (socialLinks) |
| `children` | Container (вся страница), Modal (содержимое фильма) |
| Условный рендеринг | Modal `if (!isOpen) return null`; MovieCard (цена «Бесплатно»); StatCard (isPositive); CategoryFilter (active); App (`selectedMovie &&`) |
| Функции через Props | Button `onClick`; MovieCard `onDetails`; Modal `onClose`; CategoryFilter `onSelect`; HeroSection `onButtonClick` |
| Object Props | UserProfile `user` |
| Array Props | Navigation `navItems`, CategoryFilter `categories`, Footer `socialLinks` |
| Boolean Props | Button `isDisabled`, StatCard `isPositive`, Modal `isOpen` |
| Destructuring | Сигнатура каждого компонента: `function Badge({ label, colorScheme })` |

Порядок данных: `data/*.js` → `App.jsx` (родитель, хранит State) → компоненты (получают Props) → вложенные компоненты (MovieCard → Badge, RatingStars, Button).

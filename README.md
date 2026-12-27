# MovieHub (Lab 2 → … → Homework 14)
```
npm install
npm run dev      # откроется http://localhost:5173 (перед запуском создаётся public/movies.json из src/data/movies.js)
npm run build    # production-сборка
npm test         # Vitest + React Testing Library (разовый прогон); npm run test:watch — режим наблюдения
```
Нужен Node.js 18+ и интернет (постеры с picsum.photos).

## Homework 14 — интеграция проекта
Все прежние задания объединены в одно приложение; отдельных демо-страниц старых работ больше нет (`/patterns`, `/form-builder`, `/performance`, `/tasks`, `/users` убраны, они остались в старых архивах).

**Структура `src/`**
| Папка | Что внутри |
|---|---|
| `components/common` | Button (`variant`), Input, Select, Card, Loader, ErrorMessage, EmptyState, Modal, Tabs, Accordion, Badge, Pagination, SearchBar, Toast и др. — без бизнес-логики страниц |
| `components/layout` | MainLayout (Header + `<Outlet/>` + Footer), Header, Navigation, Footer, UserProfile, ScrollProgress |
| `components/product` | ProductCard (`React.memo`), ProductList, ProductStats (`useMemo`), CategoryFilter, FavoriteButton |
| `components/cart` | CartItem, CartSummary |
| `components/auth`, `components/home` | LoginForm, RegisterForm; блоки главной страницы |
| `pages` | HomePage, ProductsPage, ProductDetailsPage, FavoritesPage, CartPage, AboutPage, LoginPage, RegisterPage, ProfilePage (+ ProfileOverviewPage, OrdersPage, SettingsPage), NotFoundPage |
| `routes` | `AppRoutes.jsx`, `ProtectedRoute.jsx` |
| `context` | ThemeContext, AuthContext, FavoritesContext, CartContext (`useReducer`), ProductsContext, ToastContext, AppProviders |
| `hooks` | `useFetch`, `useDebounce`, `useProductFilters`, `usePageTitle` |
| `services` | `api.js` (все запросы), `accounts.js`, `orders.js` |
| `utils` | `validation.js`, `products.js` (поиск/сортировка/страницы), `format.js`, `storage.js` |
| `tests` | `setup.js`, `helpers.jsx` и тесты |

**Маршруты**
| URL | Страница | Примечание |
|---|---|---|
| `/` | HomePage | |
| `/products` | ProductsPage | поиск (debounce), жанр, сортировка и страница в URL: `/products?search=inter&category=Sci-Fi&sort=title&page=2`; состояния loading / error (с повтором) / empty |
| `/products/:id` | ProductDetailsPage | `useParams`; кнопка «Назад» через `useNavigate`; неизвестный id → «Фильм не найден» |
| `/favorites` | FavoritesPage | общее состояние из FavoritesContext |
| `/cart` | CartPage | CartContext: добавить, удалить, количество, сумма; оформление заказа (гость → `/login`) |
| `/profile` | ProfilePage + `<Outlet/>` | **защищён** `ProtectedRoute` (гость → `/login`, после входа возврат назад) |
| `/profile/orders`, `/profile/settings` | вложенные страницы | заказы пользователя; имя и тема |
| `/login`, `/register` | формы | controlled-поля, валидация, ошибки, сброс |
| `/about` | AboutPage | |
| `*` | NotFoundPage | последний маршрут |

**Тесты** (`src/tests`, 59 тестов): каталог, поиск, фильтр, сортировка, пустое состояние и ошибки API; детали и «Назад»; корзина (добавить, количество, удалить, сумма); избранное; регистрация; вход; защита профиля, вложенные маршруты, 404; `cartReducer`, validation, products, format, `api.request`.

**Важно**
- «API» каталога — статический `public/movies.json`, который создаёт `scripts/export-movies.mjs`.
- Аккаунты хранятся в localStorage, пароли — только PBKDF2-хеш (учебная имитация, не настоящая защита).
- Меню (`navItems`) изменено по заданию: Главная, Фильмы, Избранное, Корзина, О проекте.

## Что было в прошлых заданиях (кратко)
## useState (Lab 3)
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

## useEffect (Lab 4)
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

## Homework 5–6 (Context, Router)
Context (`Theme`, `Auth`, `Favorites`) и React Router теперь собраны в `context/` и `routes/AppRoutes.jsx`; описание маршрутов — в таблице Homework 14 выше.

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

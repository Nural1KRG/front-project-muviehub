# MovieHub — итоговый проект (Homework 14)

Онлайн-кинотеатр на React 18 + Vite + React Router v6. Все предыдущие работы объединены в одно приложение.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production-сборка
npm test         # тесты Vitest + React Testing Library (один прогон)
npm run test:watch
```

`npm run dev` и `npm run build` сначала создают `public/movies.json` из `src/data/movies.js` (скрипт `scripts/export-movies.mjs`). Этот файл — «API» каталога.

## Структура `src`

| Папка | Назначение |
|---|---|
| `components/common` | Button, Input, Select, Modal, Card, Loader, ErrorMessage, EmptyState, Tabs, Accordion и др. |
| `components/layout` | MainLayout, Header, Navigation, Footer, UserProfile |
| `components/product` | ProductCard, ProductList, ProductStats, CategoryFilter, FavoriteButton |
| `components/cart` | CartItem, CartSummary |
| `components/auth`, `components/home` | формы входа/регистрации, блоки главной |
| `pages` | страницы маршрутов |
| `routes` | `AppRoutes`, `ProtectedRoute` |
| `context` | Theme, Auth, Favorites, Cart (useReducer), Products, Toast, AppProviders |
| `hooks` | useFetch, useDebounce, useProductFilters, usePageTitle |
| `services` | `api.js` (все запросы), `accounts.js`, `orders.js` |
| `utils` | validation, products (поиск/сортировка/страницы), format, storage |
| `tests` | тесты и вспомогательные функции |

## Маршруты

`/` главная · `/products` каталог · `/products/:id` фильм · `/favorites` · `/cart` · `/profile` (защищён) с вложенными `/profile/orders` и `/profile/settings` · `/login` · `/register` · `/about` · `*` страница 404.

## Заметки

- Каталог: поиск (с debounce), жанр, сортировка и страница хранятся в URL (`useSearchParams`).
- Пароли в localStorage хранятся только в виде PBKDF2-хеша — это учебная имитация, не настоящая защита.
- Страницы старых демо-заданий (patterns, form-builder, performance, tasks, users) убраны из приложения; они остались в zip-архивах прошлых работ.

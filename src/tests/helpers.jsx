import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import userEvent from "@testing-library/user-event";
import AppProviders from "../context/AppProviders";
import AppRoutes from "../routes/AppRoutes";

// Небольшой набор фильмов вместо реального /movies.json: тесты не зависят от основного каталога
export const testMovies = [
  { id: 1, title: "Interstellar", description: "Космос и время.", imageUrl: "/i.jpg", rating: 4.8, reviewsCount: 100, genre: "Sci-Fi", year: 2014, price: 0 },
  { id: 2, title: "Inception", description: "Сны внутри снов.", imageUrl: "/n.jpg", rating: 4.7, reviewsCount: 90, genre: "Sci-Fi", year: 2010, price: 10 },
  { id: 3, title: "Joker", description: "История Артура.", imageUrl: "/j.jpg", rating: 4.5, reviewsCount: 80, genre: "Drama", year: 2019, price: 12.5 },
];

// Подменяет fetch: /movies.json отдаёт testMovies, либо ошибку (status) / обрыв сети (status = "network")
export function mockMoviesApi({ status = 200, movies = testMovies } = {}) {
  const fetchMock = vi.fn(async () => {
    if (status === "network") throw new TypeError("Failed to fetch");
    return { ok: status >= 200 && status < 300, status, json: async () => movies };
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Флаги совместимости с React Router v7 (убирают предупреждения в консоли)
export const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

// Рисует приложение целиком (провайдеры + маршруты) по заданному адресу
export function renderApp(route = "/") {
  const user = userEvent.setup();
  const utils = render(
    <MemoryRouter initialEntries={[route]} future={routerFuture}>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </MemoryRouter>
  );
  return { user, ...utils };
}

// Заполняет и отправляет форму регистрации
export async function fillRegistration(user, { name = "Анна", email = "anna@mail.com", password = "secret1", age = "25" } = {}) {
  await user.type(screen.getByLabelText("Имя"), name);
  await user.type(screen.getByLabelText("Email"), email);
  await user.type(screen.getByLabelText("Пароль"), password);
  await user.type(screen.getByLabelText("Возраст"), age);
  await user.selectOptions(screen.getByLabelText("Страна"), "Казахстан");
  await user.click(screen.getByLabelText("Женский"));
  await user.click(screen.getByLabelText("Драма"));
  await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));
}

// Ждёт завершения фонового запроса каталога, чтобы тесты страниц, которым фильмы не нужны, не давали предупреждений act()
export async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

import { screen, within, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { renderApp, mockMoviesApi } from "./helpers";

describe("Каталог", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("показывает загрузку, затем список фильмов", async () => {
    renderApp("/products");
    expect(screen.getByText("Загрузка фильмов...")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: /Interstellar/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Inception/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Joker/ })).toBeInTheDocument();
  });

  it("ищет фильм по названию", async () => {
    const { user } = renderApp("/products");
    await screen.findByRole("heading", { name: /Interstellar/ });

    await user.type(screen.getByLabelText("Поиск фильмов"), "joker");

    // поиск работает с задержкой (useDebounce), поэтому ждём результат
    await waitFor(() => expect(screen.queryByRole("heading", { name: /Interstellar/ })).not.toBeInTheDocument());
    expect(screen.getByRole("heading", { name: /Joker/ })).toBeInTheDocument();
  });

  it("фильтрует по жанру", async () => {
    const { user } = renderApp("/products");
    await screen.findByRole("heading", { name: /Joker/ });

    await user.click(screen.getByRole("button", { name: "Sci-Fi" }));

    expect(screen.queryByRole("heading", { name: /Joker/ })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Inception/ })).toBeInTheDocument();
  });

  it("сортирует по названию", async () => {
    const { user } = renderApp("/products");
    await screen.findByRole("heading", { name: /Joker/ });

    await user.selectOptions(screen.getByLabelText("Сортировка"), "title");

    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles[0]).toMatch(/Inception/);
    expect(titles[2]).toMatch(/Joker/);
  });

  it("показывает пустое состояние и сбрасывает фильтры", async () => {
    const { user } = renderApp("/products?search=zzzz");
    expect(await screen.findByText(/Ничего не найдено/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Сбросить фильтры" }));
    expect(await screen.findByRole("heading", { name: /Interstellar/ })).toBeInTheDocument();
  });
});

describe("Каталог: ошибки API", () => {
  it("показывает ошибку сервера и повторяет запрос", async () => {
    mockMoviesApi({ status: 500 });
    const { user } = renderApp("/products");
    expect(await screen.findByText("Ошибка сервера: 500")).toBeInTheDocument();

    mockMoviesApi(); // сервер «ожил»
    await user.click(screen.getByRole("button", { name: "Повторить запрос" }));
    expect(await screen.findByRole("heading", { name: /Interstellar/ })).toBeInTheDocument();
  });

  it("показывает сообщение, если сеть недоступна", async () => {
    mockMoviesApi({ status: "network" });
    renderApp("/products");
    expect(await screen.findByText(/Не удалось связаться с сервером/)).toBeInTheDocument();
  });
});

import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { renderApp, mockMoviesApi, settle } from "./helpers";

describe("Маршруты и навигация", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("главная страница отображается в общем MainLayout (шапка, футер)", async () => {
    renderApp("/");
    await settle();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Главное меню" })).toBeInTheDocument();
  });

  it.each([
    ["/products", "Фильмы"],
    ["/favorites", "Избранное"],
    ["/cart", "Корзина"],
    ["/login", "Вход"],
    ["/register", "Регистрация"],
  ])("маршрут %s открывает страницу «%s»", async (path, title) => {
    renderApp(path);
    await settle();
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  });

  it("неизвестный адрес показывает 404", async () => {
    renderApp("/no-such-page");
    await settle();
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Страница не найдена")).toBeInTheDocument();
  });

  it("несуществующий вложенный адрес /profile/xyz показывает 404", async () => {
    renderApp("/profile/xyz");
    await settle();
    expect(screen.getByText("Страница не найдена")).toBeInTheDocument();
  });

  it("ссылка «На главную» на странице 404 ведёт на главную", async () => {
    const { user } = renderApp("/oops");
    await user.click(screen.getByRole("link", { name: "На главную", exact: true }));
    expect(screen.queryByText("404")).not.toBeInTheDocument();
  });

  it("переходы по меню работают, активная ссылка подсвечена", async () => {
    const { user } = renderApp("/");
    await user.click(screen.getByRole("link", { name: "Фильмы" }));
    expect(await screen.findByRole("heading", { name: "Фильмы" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Фильмы" })).toHaveClass("active");
    expect(screen.getByRole("link", { name: "Главная" })).not.toHaveClass("active");
  });

  it("страница «О проекте» доступна", async () => {
    renderApp("/about");
    expect(await screen.findByRole("heading", { name: "О проекте" })).toBeInTheDocument();
  });
});

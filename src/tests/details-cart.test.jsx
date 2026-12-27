import { screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { renderApp, mockMoviesApi, settle } from "./helpers";

describe("Страница фильма", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("открывается из каталога по клику на название", async () => {
    const { user } = renderApp("/products");
    const title = await screen.findByRole("heading", { name: /Inception/ });
    await user.click(within(title).getByRole("link", { name: "Inception" }));

    expect(await screen.findByRole("heading", { level: 1, name: /Inception/ })).toBeInTheDocument();
    expect(screen.getByText("Сны внутри снов.")).toBeInTheDocument();
  });

  it("открывается по прямой ссылке /products/:id", async () => {
    renderApp("/products/3");
    expect(await screen.findByRole("heading", { level: 1, name: /Joker/ })).toBeInTheDocument();
  });

  it("показывает «Фильм не найден» для неизвестного id", async () => {
    renderApp("/products/999");
    expect(await screen.findByText("Фильм не найден")).toBeInTheDocument();
  });

  it("кнопка «Назад» возвращает в каталог", async () => {
    const { user } = renderApp("/products");
    const title = await screen.findByRole("heading", { name: /Joker/ });
    await user.click(within(title).getByRole("link", { name: "Joker" }));
    await screen.findByRole("heading", { level: 1, name: /Joker/ });

    await user.click(screen.getByRole("button", { name: /Назад/ }));
    expect(await screen.findByRole("heading", { name: "Фильмы" })).toBeInTheDocument();
  });
});

describe("Корзина", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  async function addFromCatalog(user, title) {
    const heading = await screen.findByRole("heading", { name: new RegExp(title) });
    await user.click(within(heading.closest("article")).getByRole("button", { name: "В корзину" }));
  }

  it("пустая корзина показывает пустое состояние", async () => {
    renderApp("/cart");
    await settle();
    expect(screen.getByText(/Корзина пуста/)).toBeInTheDocument();
  });

  it("добавляет фильм в корзину и считает сумму", async () => {
    const { user } = renderApp("/products");
    await addFromCatalog(user, "Inception");
    await addFromCatalog(user, "Joker");

    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    const list = await screen.findByRole("list");
    expect(within(list).getByText("Inception")).toBeInTheDocument();
    expect(within(list).getByText("Joker")).toBeInTheDocument();
    expect(screen.getAllByText("$22.50").length).toBeGreaterThan(0); // 10 + 12.5
  });

  it("повторное добавление увеличивает количество", async () => {
    const { user } = renderApp("/products");
    await addFromCatalog(user, "Inception");
    await addFromCatalog(user, "Inception");

    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    await screen.findByText("Inception");
    expect(screen.getAllByText("$20.00").length).toBeGreaterThan(0);
  });

  it("меняет количество кнопками + и −", async () => {
    const { user } = renderApp("/products");
    await addFromCatalog(user, "Joker");
    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    await screen.findByText("Joker");

    await user.click(screen.getByRole("button", { name: "Больше" }));
    expect(screen.getAllByText("$25.00").length).toBeGreaterThan(0);

    expect(screen.getByRole("button", { name: "Меньше" })).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "Меньше" }));
    expect(screen.getByRole("button", { name: "Меньше" })).toBeDisabled(); // меньше 1 нельзя
  });

  it("удаляет фильм из корзины", async () => {
    const { user } = renderApp("/products");
    await addFromCatalog(user, "Joker");
    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    await screen.findByText("Joker");

    await user.click(screen.getByRole("button", { name: "Удалить Joker" }));
    expect(screen.getByText(/Корзина пуста/)).toBeInTheDocument();
  });

  it("добавляет фильм со страницы деталей", async () => {
    const { user } = renderApp("/products/2");
    await screen.findByRole("heading", { level: 1, name: /Inception/ });
    await user.click(screen.getByRole("button", { name: "В корзину" }));
    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    expect(await screen.findByText("Inception")).toBeInTheDocument();
  });
});

describe("Избранное", () => {
  it("общее состояние: фильм из каталога появляется на странице избранного", async () => {
    mockMoviesApi();
    const { user } = renderApp("/products");
    const heading = await screen.findByRole("heading", { name: /Joker/ });
    await user.click(within(heading.closest("article")).getByRole("button", { name: /избранн/i }));

    await user.click(screen.getByRole("link", { name: /Избранное/ }));
    expect(await screen.findByRole("heading", { name: /Joker/ })).toBeInTheDocument();
  });
});

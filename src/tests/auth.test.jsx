import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { createAccount } from "../services/accounts";
import { renderApp, mockMoviesApi, fillRegistration, settle } from "./helpers";

const ACCOUNT = { name: "Анна", email: "anna@mail.com", password: "secret1" };

// Регистрирует аккаунт через форму, затем открывает страницу входа в том же приложении
async function registerThenOpenLogin(user) {
  await fillRegistration(user, ACCOUNT);
  await screen.findByText("Форма успешно отправлена");
  await user.click(screen.getByRole("link", { name: "войти" }));
}

async function logIn(user, email = ACCOUNT.email, password = ACCOUNT.password) {
  await user.type(screen.getByLabelText("Email"), email);
  await user.type(screen.getByLabelText("Пароль"), password);
  await user.click(screen.getByRole("button", { name: "Войти" }));
}

describe("Регистрация", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("показывает ошибки валидации для пустой формы", async () => {
    const { user } = renderApp("/register");
    await settle();
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(screen.getByText("Введите имя")).toBeInTheDocument();
    expect(screen.getByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Пароль должен содержать минимум 6 символов")).toBeInTheDocument();
    expect(screen.getByText("Возраст должен быть не меньше 18 лет")).toBeInTheDocument();
    expect(screen.getByText("Выберите страну", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText("Выберите пол")).toBeInTheDocument();
    expect(screen.getByText("Выберите хотя бы один жанр")).toBeInTheDocument();
  });

  it("создаёт аккаунт и не хранит пароль в открытом виде", async () => {
    const { user } = renderApp("/register");
    await fillRegistration(user, ACCOUNT);

    expect(await screen.findByText("Форма успешно отправлена")).toBeInTheDocument();
    expect(screen.queryByText(ACCOUNT.password)).not.toBeInTheDocument();
    expect(localStorage.getItem("accounts")).not.toContain(ACCOUNT.password);
    expect(localStorage.getItem("accounts")).toContain(ACCOUNT.email);
  });

  it("не даёт зарегистрировать один email дважды", async () => {
    const { user } = renderApp("/register");
    await fillRegistration(user, ACCOUNT);
    await screen.findByText("Форма успешно отправлена");

    await user.click(screen.getByRole("button", { name: "Очистить форму" }));
    await fillRegistration(user, ACCOUNT);
    expect(await screen.findByText("Этот email уже зарегистрирован")).toBeInTheDocument();
  });

  it("кнопка «Сбросить» очищает форму и ошибки", async () => {
    const { user } = renderApp("/register");
    await user.type(screen.getByLabelText("Имя"), "Анна");
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));
    expect(screen.getByText("Введите email")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Сбросить" }));
    expect(screen.getByLabelText("Имя")).toHaveValue("");
    expect(screen.queryByText("Введите email")).not.toBeInTheDocument();
  });
});

describe("Вход", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("валидирует пустую форму", async () => {
    const { user } = renderApp("/login");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();
  });

  it("отклоняет неизвестный email", async () => {
    const { user } = renderApp("/login");
    await logIn(user, "nobody@mail.com", "secret1");
    expect(await screen.findByText("Неверный email или пароль")).toBeInTheDocument();
  });

  it("отклоняет неверный пароль", async () => {
    const { user } = renderApp("/register");
    await registerThenOpenLogin(user);
    await logIn(user, ACCOUNT.email, "wrong-pass");
    expect(await screen.findByText("Неверный email или пароль")).toBeInTheDocument();
    expect(localStorage.getItem("user")).toBeNull();
  });

  it("пускает с верными данными и открывает каталог", async () => {
    const { user } = renderApp("/register");
    await registerThenOpenLogin(user);
    await logIn(user);

    expect(await screen.findByRole("heading", { name: "Фильмы" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Выйти" })).toBeInTheDocument();
    // в сессии нет ни пароля, ни хеша
    const session = localStorage.getItem("user");
    expect(session).toContain(ACCOUNT.email);
    expect(session).not.toContain(ACCOUNT.password);
    expect(session).not.toContain("hash");
  });
});

describe("Защищённый профиль", () => {
  beforeEach(() => {
    mockMoviesApi();
  });

  it("перенаправляет гостя с /profile на /login", async () => {
    renderApp("/profile");
    await settle();
    expect(screen.getByRole("heading", { name: "Вход" })).toBeInTheDocument();
    expect(screen.getByText(/Для доступа к странице \/profile нужно войти/)).toBeInTheDocument();
  });

  it("закрывает вложенные страницы для гостя", async () => {
    renderApp("/profile/orders");
    await settle();
    expect(screen.getByRole("heading", { name: "Вход" })).toBeInTheDocument();
  });

  it("после входа возвращает на запрошенную страницу профиля", async () => {
    await createAccount({ ...ACCOUNT, age: "25", country: "Казахстан", gender: "Женский", skills: ["Драма"], about: "" });
    const { user } = renderApp("/profile/orders");
    await logIn(user);

    expect(await screen.findByText("Заказов пока нет")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: ACCOUNT.name })).toBeInTheDocument();
  });

  it("вошедший пользователь видит профиль и вложенные страницы", async () => {
    const { user } = renderApp("/register");
    await registerThenOpenLogin(user);
    await logIn(user);
    await screen.findByRole("heading", { name: "Фильмы" });

    await user.click(screen.getByRole("link", { name: "Профиль" }));
    expect(await screen.findByRole("heading", { level: 1, name: ACCOUNT.name })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Заказы" }));
    expect(await screen.findByText("Заказов пока нет")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Настройки" }));
    expect(await screen.findByLabelText("Имя")).toHaveValue(ACCOUNT.name);
  });

  it("после выхода профиль снова закрыт", async () => {
    const { user } = renderApp("/register");
    await registerThenOpenLogin(user);
    await logIn(user);
    await screen.findByRole("heading", { name: "Фильмы" });

    await user.click(screen.getByRole("button", { name: "Выйти" }));
    await waitFor(() => expect(localStorage.getItem("user")).toBeNull());
    await user.click(screen.getByRole("link", { name: "Войти" }));
    expect(screen.queryByRole("link", { name: "Профиль" })).not.toBeInTheDocument();
  });

  it("оформление заказа создаёт заказ и очищает корзину", async () => {
    const { user } = renderApp("/register");
    await registerThenOpenLogin(user);
    await logIn(user);

    const card = (await screen.findByRole("heading", { name: /Joker/ })).closest("article");
    await user.click(within(card).getByRole("button", { name: "В корзину" }));
    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    await user.click(await screen.findByRole("button", { name: "Оформить заказ" }));

    expect(await screen.findByText(/Joker × 1/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("cart"))).toEqual([]);
  });

  it("гость при оформлении заказа отправляется на вход и возвращается в корзину", async () => {
    await createAccount({ ...ACCOUNT, age: "25", country: "Казахстан", gender: "Женский", skills: ["Драма"], about: "" });
    const { user } = renderApp("/products");

    const card = (await screen.findByRole("heading", { name: /Joker/ })).closest("article");
    await user.click(within(card).getByRole("button", { name: "В корзину" }));
    await user.click(screen.getByRole("link", { name: /Корзина/ }));
    await user.click(await screen.findByRole("button", { name: "Оформить заказ" }));

    expect(await screen.findByRole("heading", { name: "Вход" })).toBeInTheDocument();
    await logIn(user);
    expect(await screen.findByRole("button", { name: "Оформить заказ" })).toBeInTheDocument();
  });
});

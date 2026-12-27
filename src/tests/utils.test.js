import { describe, expect, it } from "vitest";
import { validateLogin, validateRegistration, validateSettings, isValidEmail } from "../utils/validation";
import { filterProducts, sortProducts, paginate, calculateStats } from "../utils/products";
import { formatPrice, formatTotal } from "../utils/format";
import { cartReducer, MAX_QUANTITY } from "../context/CartContext";
import { request } from "../services/api";
import { vi } from "vitest";
import { testMovies } from "./helpers";

describe("validation", () => {
  it("проверяет email", () => {
    expect(isValidEmail("a@b.co")).toBe(true);
    expect(isValidEmail("abc")).toBe(false);
  });

  it("validateLogin возвращает ошибки только для неверных полей", () => {
    expect(validateLogin({ email: "", password: "" })).toEqual({ email: "Введите email", password: "Введите пароль" });
    expect(validateLogin({ email: "a@b.co", password: "x" })).toEqual({});
  });

  it("validateRegistration принимает корректные данные", () => {
    const ok = { name: "A", email: "a@b.co", password: "123456", age: "18", country: "Казахстан", gender: "Мужской", skills: ["Драма"] };
    expect(validateRegistration(ok)).toEqual({});
    expect(validateRegistration({ ...ok, age: "17" }).age).toBeDefined();
    expect(validateRegistration({ ...ok, password: "12345" }).password).toBeDefined();
  });

  it("validateSettings требует имя", () => {
    expect(validateSettings({ name: "  " }).name).toBeDefined();
  });
});

describe("products utils", () => {
  it("фильтрует по жанру и названию", () => {
    expect(filterProducts(testMovies, { genre: "Drama" })).toHaveLength(1);
    expect(filterProducts(testMovies, { search: "INCEP" })).toHaveLength(1);
    expect(filterProducts(testMovies, { search: "zzz" })).toHaveLength(0);
  });

  it("сортирует, не меняя исходный массив", () => {
    const copy = [...testMovies];
    expect(sortProducts(testMovies, "price-desc")[0].title).toBe("Joker");
    expect(testMovies).toEqual(copy);
  });

  it("разбивает на страницы и ограничивает номер страницы", () => {
    const items = Array.from({ length: 10 }, (_, i) => i);
    expect(paginate(items, 2, 6).items).toHaveLength(4);
    expect(paginate(items, 99, 6).currentPage).toBe(2);
  });

  it("считает статистику", () => {
    expect(calculateStats([])).toEqual({ count: 0, avgPrice: 0, avgRating: 0 });
    expect(calculateStats(testMovies).count).toBe(3);
  });
});

describe("format", () => {
  it("форматирует цену", () => {
    expect(formatPrice(0)).toBe("Бесплатно");
    expect(formatPrice(9.5)).toBe("$9.50");
    expect(formatTotal(0)).toBe("$0.00");
  });
});

describe("cartReducer", () => {
  const [a, b] = testMovies;

  it("добавляет новый товар с количеством 1 и увеличивает существующий", () => {
    let state = cartReducer([], { type: "ADD", product: a });
    expect(state).toHaveLength(1);
    state = cartReducer(state, { type: "ADD", product: a });
    expect(state[0].quantity).toBe(2);
  });

  it("не превышает максимум", () => {
    const state = cartReducer([{ ...a, quantity: MAX_QUANTITY }], { type: "ADD", product: a });
    expect(state[0].quantity).toBe(MAX_QUANTITY);
  });

  it("SET_QUANTITY ограничивает значение от 1 до максимума", () => {
    const start = [{ ...a, quantity: 3 }];
    expect(cartReducer(start, { type: "SET_QUANTITY", id: a.id, quantity: 0 })[0].quantity).toBe(1);
    expect(cartReducer(start, { type: "SET_QUANTITY", id: a.id, quantity: 99 })[0].quantity).toBe(MAX_QUANTITY);
  });

  it("REMOVE и CLEAR", () => {
    const start = [{ ...a, quantity: 1 }, { ...b, quantity: 1 }];
    expect(cartReducer(start, { type: "REMOVE", id: a.id })).toHaveLength(1);
    expect(cartReducer(start, { type: "CLEAR" })).toEqual([]);
  });
});

describe("services/api request", () => {
  it("превращает HTTP-ошибку в понятное сообщение", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: false, status: 404 })));
    await expect(request("/x")).rejects.toThrow("Ошибка сервера: 404");
  });

  it("превращает сетевую ошибку в понятное сообщение", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("fail"); }));
    await expect(request("/x")).rejects.toThrow(/Не удалось связаться/);
  });
});

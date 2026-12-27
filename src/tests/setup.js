import "@testing-library/jest-dom/vitest";
import { webcrypto } from "node:crypto";
import { afterEach, beforeEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Web Crypto нужен для хеширования паролей (services/accounts.js)
if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true });
}

// Каждый тест начинается с чистого localStorage (аккаунты, корзина, избранное, сессия)
beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

// jsdom не реализует matchMedia (его использует ThemeContext) — подставляем простую заглушку
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}
// scrollTo тоже не реализован в jsdom
window.scrollTo = () => {};

// Все обращения к API проекта собраны здесь. Адреса — в endpoints, а общий запрос — в request().
// Каталог фильмов отдаёт файл /movies.json (его создаёт scripts/export-movies.mjs из src/data/movies.js).

export const endpoints = {
  products: "/movies.json",
};

// GET-запрос с разбором JSON. Бросает Error с понятным текстом:
// - HTTP-ошибка (404, 500...) → «Ошибка сервера: код»;
// - API недоступен (нет сети) → «Не удалось связаться с сервером...».
// AbortError пробрасывается как есть: так вызывающий код отличает отмену запроса от ошибки.
export async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Не удалось связаться с сервером. Проверьте подключение к интернету.");
  }
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  return response.json();
}

export function getProducts(options) {
  return request(endpoints.products, options);
}

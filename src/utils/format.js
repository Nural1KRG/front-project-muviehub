// Цена фильма: 0 означает «Бесплатно»
export function formatPrice(price) {
  return price === 0 ? "Бесплатно" : `$${price.toFixed(2)}`;
}

// Сумма заказа или корзины (ноль показываем как $0.00)
export function formatTotal(total) {
  return `$${total.toFixed(2)}`;
}

export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" });
}

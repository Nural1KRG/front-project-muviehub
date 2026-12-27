import { readJSON, writeJSON } from "../utils/storage";

// Заказы хранятся в localStorage отдельно для каждого пользователя (по email). Backend в проекте нет.
const keyFor = (email) => `orders:${email.trim().toLowerCase()}`;

export function getOrders(email) {
  const orders = readJSON(keyFor(email), []);
  return Array.isArray(orders) ? orders : [];
}

// items — позиции корзины, total — сумма. Новый заказ добавляется в начало списка.
export function addOrder(email, { items, total }) {
  const order = { id: Date.now(), date: new Date().toISOString(), items, total };
  writeJSON(keyFor(email), [order, ...getOrders(email)]);
  return order;
}

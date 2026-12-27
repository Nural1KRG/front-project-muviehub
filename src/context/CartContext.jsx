import { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from "react";
import { readJSON, writeJSON } from "../utils/storage";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);
const STORAGE_KEY = "cart";
export const MAX_QUANTITY = 10;

// Из фильма в корзину попадают только нужные поля плюс quantity (количество билетов)
const toCartItem = ({ id, title, imageUrl, price, genre, year }) => ({ id, title, imageUrl, price, genre, year, quantity: 1 });

// Reducer — единственное место, где меняется корзина. Он чистый: не обращается к localStorage и не показывает уведомления.
export function cartReducer(items, action) {
  switch (action.type) {
    case "ADD": {
      const exists = items.some((item) => item.id === action.product.id);
      if (!exists) return [...items, toCartItem(action.product)];
      return items.map((item) =>
        item.id === action.product.id ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) } : item
      );
    }
    case "REMOVE":
      return items.filter((item) => item.id !== action.id);
    case "SET_QUANTITY": {
      const quantity = Math.min(MAX_QUANTITY, Math.max(1, action.quantity)); // не меньше 1 и не больше MAX_QUANTITY
      return items.map((item) => (item.id === action.id ? { ...item, quantity } : item));
    }
    case "CLEAR":
      return [];
    default:
      return items;
  }
}

function readSavedCart() {
  const saved = readJSON(STORAGE_KEY, []);
  return Array.isArray(saved) ? saved.filter((i) => i && typeof i === "object" && "id" in i && i.quantity >= 1) : [];
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, readSavedCart);
  const { showToast } = useToast();

  useEffect(() => {
    writeJSON(STORAGE_KEY, items);
  }, [items]);

  // dispatch и showToast не меняются между рендерами, поэтому функции ниже тоже стабильны
  const addToCart = useCallback(
    (product) => {
      dispatch({ type: "ADD", product });
      showToast("Фильм добавлен в корзину");
    },
    [showToast]
  );
  const removeFromCart = useCallback((id) => dispatch({ type: "REMOVE", id }), []);
  const setQuantity = useCallback((id, quantity) => dispatch({ type: "SET_QUANTITY", id, quantity }), []);
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  const value = useMemo(
    () => ({ items, totalItems, totalPrice, addToCart, removeFromCart, setQuantity, clearCart }),
    [items, totalItems, totalPrice, addToCart, removeFromCart, setQuantity, clearCart]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

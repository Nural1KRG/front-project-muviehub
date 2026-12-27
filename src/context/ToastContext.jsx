import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

const ToastContext = createContext(null);

// Одно уведомление для всего приложения (избранное, корзина, заказы). Исчезает через 3 секунды.
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null); // { id, message } или null

  // Cleanup отменяет таймер, если появилось новое уведомление или компонент удалён
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Новый id нужен, чтобы повторное такое же сообщение перезапускало таймер
  const showToast = useCallback((message) => setToast({ id: Date.now() + Math.random(), message }), []);

  const value = useMemo(() => ({ toast, showToast }), [toast, showToast]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>");
  return context;
}

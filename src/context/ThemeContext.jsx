import { createContext, useContext, useState, useEffect, useRef, useMemo, useCallback } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  // Если пользователь уже выбирал тему — берём её, иначе тему операционной системы
  const savedTheme = readSavedTheme();
  const userChose = useRef(savedTheme !== null);
  const [theme, setTheme] = useState(
    () => savedTheme ?? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light")
  );

  // Пока пользователь сам не выбирал тему, следуем за системной; cleanup снимает listener
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const handleChange = (event) => {
      if (!userChose.current) {
        setTheme(event.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Сохраняем только осознанный выбор пользователя
  useEffect(() => {
    if (!userChose.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // localStorage недоступен — тема просто не сохранится
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    userChose.current = true;
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Явный выбор темы (например, в настройках профиля)
  const chooseTheme = useCallback((nextTheme) => {
    userChose.current = true;
    setTheme(nextTheme);
  }, []);

  const value = useMemo(
    () => ({ theme, isDarkMode: theme === "dark", toggleTheme, setTheme: chooseTheme }),
    [theme, toggleTheme, chooseTheme]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}

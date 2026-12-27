import { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from "react";
import { readJSON, writeJSON } from "../utils/storage";
import { useToast } from "./ToastContext";

const FavoritesContext = createContext(null);
const STORAGE_KEY = "favorites";

// В избранном хранятся объекты фильмов; значения неправильного формата (например, старый список id) отбрасываются
function readSavedFavorites() {
  const saved = readJSON(STORAGE_KEY, []);
  return Array.isArray(saved) ? saved.filter((m) => m && typeof m === "object" && "id" in m) : [];
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readSavedFavorites);
  const { showToast } = useToast();

  useEffect(() => {
    writeJSON(STORAGE_KEY, favorites);
  }, [favorites]);

  // Свежий список для обработчиков: функции ниже не зависят от favorites и сохраняют одну ссылку между
  // рендерами — это нужно, чтобы React.memo у ProductCard не перерисовывал все карточки при каждом изменении.
  const favoritesRef = useRef(favorites);
  favoritesRef.current = favorites;

  const addToFavorites = useCallback(
    (movie) => {
      if (favoritesRef.current.some((m) => m.id === movie.id)) return;
      setFavorites((prev) => [...prev, movie]);
      showToast("Фильм добавлен в избранное");
    },
    [showToast]
  );

  const removeFromFavorites = useCallback(
    (movieId) => {
      setFavorites((prev) => prev.filter((m) => m.id !== movieId));
      showToast("Фильм удалён из избранного");
    },
    [showToast]
  );

  const toggleFavorite = useCallback(
    (movie) => {
      if (favoritesRef.current.some((m) => m.id === movie.id)) removeFromFavorites(movie.id);
      else addToFavorites(movie);
    },
    [addToFavorites, removeFromFavorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    showToast("Избранное очищено");
  }, [showToast]);

  // Множество id для быстрой проверки «этот фильм в избранном?»
  const favoriteIds = useMemo(() => new Set(favorites.map((m) => m.id)), [favorites]);

  const value = useMemo(
    () => ({
      favorites,
      favoriteIds,
      totalCount: favorites.length,
      isFavorite: (movieId) => favoriteIds.has(movieId),
      addToFavorites,
      removeFromFavorites,
      toggleFavorite,
      clearFavorites,
    }),
    [favorites, favoriteIds, addToFavorites, removeFromFavorites, toggleFavorite, clearFavorites]
  );
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside <FavoritesProvider>");
  }
  return context;
}

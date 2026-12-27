import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

const FavoritesContext = createContext(null);
const STORAGE_KEY = "favorites";

// В избранном хранятся объекты фильмов; значения неправильного формата (например, старый список id) отбрасываются
function readSavedFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((m) => m && typeof m === "object" && "id" in m) : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readSavedFavorites);
  // toast — уведомление о действии с избранным: { id, message } или null
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // localStorage недоступен
    }
  }, [favorites]);

  // Уведомление исчезает через 3 секунды; cleanup отменяет таймер
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = (message) => setToast({ id: Date.now(), message });

  const addToFavorites = useCallback(
    (movie) => {
      if (favorites.some((m) => m.id === movie.id)) return;
      setFavorites([...favorites, movie]);
      notify("Movie added to favorites");
    },
    [favorites]
  );

  const removeFromFavorites = useCallback(
    (movieId) => {
      setFavorites(favorites.filter((m) => m.id !== movieId));
      notify("Movie removed from favorites");
    },
    [favorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    notify("Favorites cleared");
  }, []);

  const isFavorite = useCallback((movieId) => favorites.some((m) => m.id === movieId), [favorites]);

  const value = useMemo(
    () => ({
      favorites,
      totalCount: favorites.length,
      toast,
      addToFavorites,
      removeFromFavorites,
      clearFavorites,
      isFavorite,
    }),
    [favorites, toast, addToFavorites, removeFromFavorites, clearFavorites, isFavorite]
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

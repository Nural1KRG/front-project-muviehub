import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { movies as moviesData } from "../data/movies";

const MoviesContext = createContext(null);
const LOADING_DELAY = 800; // имитация медленной сети, мс

// Единый источник списка фильмов для всех страниц (Home, Movies, MovieDetails).
// Загрузка из Lab 4 (fetch + AbortController + задержка) перенесена сюда из App.
export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let timer;
    fetch("/movies.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Bad response");
        return response.json();
      })
      .catch((error) => {
        if (error.name === "AbortError") throw error;
        return moviesData; // запасной вариант: данные из movies.js
      })
      .then((data) => {
        timer = setTimeout(() => {
          setMovies(data);
          setLoading(false);
        }, LOADING_DELAY);
      })
      .catch(() => {}); // сюда попадает только AbortError
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  const value = useMemo(() => ({ movies, loading }), [movies, loading]);
  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
}

export function useMovies() {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error("useMovies must be used inside <MoviesProvider>");
  }
  return context;
}

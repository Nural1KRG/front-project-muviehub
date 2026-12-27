import { useState, useEffect, useCallback } from "react";
import { request } from "../services/api";

// Загружает JSON по адресу url. Возвращает { data, loading, error, refetch }.
// refetch() повторяет запрос: он меняет reloadKey, а эффект зависит от [url, reloadKey].
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        setData(await request(url, { signal: controller.signal }));
      } catch (err) {
        if (err.name === "AbortError") return; // запрос отменён (смена url или уход со страницы)
        setData(null);
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, [url, reloadKey]);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, loading, error, refetch };
}
export default useFetch;

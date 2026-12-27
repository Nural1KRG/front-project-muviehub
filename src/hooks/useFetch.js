import { useState, useEffect, useCallback } from "react";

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
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`); // HTTP-ошибка (404, 500 и т.д.)
        }
        setData(await response.json());
      } catch (err) {
        if (err.name === "AbortError") return; // запрос отменён (смена url или уход со страницы)
        setData(null);
        setError(
          err instanceof TypeError
            ? "Не удалось связаться с сервером. Проверьте подключение к интернету." // API недоступен
            : err.message
        );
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

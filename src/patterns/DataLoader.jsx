import { useState, useEffect } from "react";

// Render Props: DataLoader загружает данные, а что показать — решает родитель через функцию children.
// loadData должна сохранять одну и ту же ссылку между рендерами (функция вне компонента или useCallback),
// иначе эффект будет запускать загрузку заново при каждом рендере.
function DataLoader({ loadData, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false; // игнорируем результат устаревшего запроса
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await loadData();
        if (!ignore) setData(result);
      } catch (err) {
        if (!ignore) {
          setData(null);
          setError(err.message || "Не удалось загрузить данные");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [loadData]);

  return children({ data, loading, error });
}
export default DataLoader;

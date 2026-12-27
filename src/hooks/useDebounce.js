import { useState, useEffect } from "react";

// Возвращает value с задержкой: обновляется, только если value не менялось delay миллисекунд
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // новый ввод отменяет предыдущий таймер
  }, [value, delay]);

  return debouncedValue;
}
export default useDebounce;

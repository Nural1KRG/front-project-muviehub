import { useMemo } from "react";
import { calculateStats } from "../../utils/products";
import { formatTotal } from "../../utils/format";

// Статистика по найденным фильмам. useMemo: средние значения пересчитываются только при смене списка.
function ProductStats({ products }) {
  const stats = useMemo(() => calculateStats(products), [products]);

  return (
    <div className="perf-stats">
      <span>Найдено: <strong>{stats.count}</strong></span>
      <span>Средняя цена: <strong>{formatTotal(stats.avgPrice)}</strong></span>
      <span>Средний рейтинг: <strong>{stats.avgRating.toFixed(2)}</strong></span>
    </div>
  );
}
export default ProductStats;

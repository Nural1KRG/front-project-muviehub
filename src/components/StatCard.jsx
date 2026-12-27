// Задание 8. isPositive (boolean) определяет цвет и стрелку изменения
function StatCard({ title, value, change, isPositive }) {
  return (
    <div className="stat-card">
      <span className="stat-value">{value}</span>
      <span className="stat-title">{title}</span>
      <span className={isPositive ? "change up" : "change down"}>
        {isPositive ? "▲ +" : "▼ -"}{change}%
      </span>
    </div>
  );
}
export default StatCard;

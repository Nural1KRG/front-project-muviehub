// Обычный счётчик. Его изменение перерисовывает родителя, но список фильмов от него не зависит.
function Counter({ value, onChange }) {
  return (
    <div className="qty">
      <button onClick={() => onChange(value - 1)} disabled={value <= 0} aria-label="Меньше">−</button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Больше">+</button>
    </div>
  );
}
export default Counter;

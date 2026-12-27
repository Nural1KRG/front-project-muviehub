// Количество билетов: [-] 1 [+]. Число хранит родитель (value), изменение приходит в onChange.
// Правило: значение никогда не меньше min (1) и не больше max.
function QuantitySelector({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="qty">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Меньше">−</button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Больше">+</button>
    </div>
  );
}
export default QuantitySelector;

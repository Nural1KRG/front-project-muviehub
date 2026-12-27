// Lab 3 · Задание 6. Количество билетов: [-] 1 [+]
// Само число хранится в MovieCard (useState), потому что у каждого фильма оно своё.
// Правило: quantity никогда не меньше min (1).
function QuantitySelector({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="qty">
      <button onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Меньше">−</button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Больше">+</button>
    </div>
  );
}
export default QuantitySelector;

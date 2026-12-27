// Lab 3 · Задание 3. Контролируемый input: значение берётся из state (value), а каждое нажатие клавиши
// обновляет state через onChange. state searchQuery лежит в App — там же фильтруется список фильмов.
function SearchBar({ value, onChange, placeholder = "Search movies by title..." }) {
  return (
    <div className="search">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Поиск фильмов"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange("")} aria-label="Очистить поиск">✕</button>
      )}
    </div>
  );
}
export default SearchBar;

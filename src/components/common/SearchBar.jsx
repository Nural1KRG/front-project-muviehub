import Input from "./Input";

// Контролируемое поле поиска: значение хранит родитель (value), каждое нажатие клавиши вызывает onChange.
function SearchBar({ value, onChange, placeholder = "Поиск фильмов по названию..." }) {
  return (
    <div className="search">
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Поиск фильмов"
      />
      {value && (
        <button type="button" className="search-clear" onClick={() => onChange("")} aria-label="Очистить поиск">✕</button>
      )}
    </div>
  );
}
export default SearchBar;

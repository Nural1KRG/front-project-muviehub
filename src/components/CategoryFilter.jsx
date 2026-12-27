// Задание 11. categories — жанры, activeCategory — выбранный, onSelect — функция из App
function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="filter" id="genres">
      {categories.map((category) => (
        <button
          key={category}
          className={category === activeCategory ? "chip active" : "chip"}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
export default CategoryFilter;

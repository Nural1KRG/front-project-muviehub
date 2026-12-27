// Фильтр по жанру: categories — жанры, activeCategory — выбранный, onSelect — функция из родителя
function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="filter" role="group" aria-label="Жанры">
      {categories.map((category) => (
        <button
          key={category}
          className={category === activeCategory ? "chip active" : "chip"}
          aria-pressed={category === activeCategory}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
export default CategoryFilter;

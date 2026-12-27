// Lab 3 · Задание 8. Выпадающий список сортировки. Выбранное значение (sortBy) хранится в App.
const sortOptions = [
  { value: "rating-desc", label: "Rating: High → Low" },
  { value: "rating-asc", label: "Rating: Low → High" },
  { value: "year-desc", label: "Year: New → Old" },
  { value: "year-asc", label: "Year: Old → New" },
  { value: "title-asc", label: "Title: A → Z" },
  { value: "title-desc", label: "Title: Z → A" },
];

function SortDropdown({ value, onChange }) {
  return (
    <label className="sort">
      <span>Sort by</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}
export default SortDropdown;

const filters = ["All", "Active", "Completed"];

// Переключатель фильтров. Активный фильтр помечен aria-pressed.
function TaskFilter({ filter, onChange }) {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks">
      {filters.map((name) => (
        <button
          key={name}
          className={name === filter ? "chip active" : "chip"}
          aria-pressed={name === filter}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
export default TaskFilter;

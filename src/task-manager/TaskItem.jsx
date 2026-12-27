// Одна задача: чекбокс «выполнено», название и кнопка удаления.
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? "task-item completed" : "task-item"}>
      <label>
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span className="task-title">{task.title}</span>
      </label>
      <button className="btn btn-outline" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
        Delete
      </button>
    </li>
  );
}
export default TaskItem;

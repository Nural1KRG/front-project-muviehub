import { useState } from "react";

// Форма добавления задачи. Пустую задачу не добавляет, после успешного добавления очищает поле.
function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Введите название задачи");
      return;
    }
    onAdd(trimmed);
    setTitle("");
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        aria-label="Task title"
      />
      <button type="submit" className="btn btn-primary">Add</button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
export default TaskForm;

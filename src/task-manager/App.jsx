import { useState, useRef } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import TaskFilter from "./TaskFilter";

// Task Manager (Homework 11). Состояние хранится здесь, дочерние компоненты получают данные и функции через props.
function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const nextId = useRef(1);

  const addTask = (title) => {
    setTasks((prev) => [...prev, { id: nextId.current++, title, completed: false }]);
  };
  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const visibleTasks = tasks.filter((t) =>
    filter === "All" ? true : filter === "Active" ? !t.completed : t.completed
  );

  return (
    <div className="task-manager">
      <h2>Task Manager</h2>
      <TaskForm onAdd={addTask} />
      <TaskFilter filter={filter} onChange={setFilter} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}
export default App;

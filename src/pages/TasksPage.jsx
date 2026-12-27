import { useEffect } from "react";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import TaskManager from "../task-manager/App";

// Страница с демонстрацией Task Manager для Homework 11 (маршрут /tasks)
function TasksPage() {
  useEffect(() => {
    document.title = "MovieHub — Tasks";
  }, []);

  return (
    <Container maxWidth="700px">
      <section>
        <SectionHeader title="Task Manager" subtitle="Демонстрация для тестирования (Vitest + React Testing Library)" align="left" />
        <TaskManager />
      </section>
    </Container>
  );
}
export default TasksPage;

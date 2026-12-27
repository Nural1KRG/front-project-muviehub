import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import TaskItem from "./TaskItem";

const task = { id: 1, title: "Learn React", completed: false };

// Небольшая обёртка с состоянием: так видно, как меняется отображение задачи после клика
function StatefulItem() {
  const [current, setCurrent] = useState(task);
  return (
    <TaskItem
      task={current}
      onToggle={() => setCurrent((t) => ({ ...t, completed: !t.completed }))}
      onDelete={() => {}}
    />
  );
}

describe("TaskItem", () => {
  test("отображает название задачи", () => {
    render(<TaskItem task={task} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText("Learn React")).toBeInTheDocument();
  });

  test("удаляет задачу по кнопке Delete", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<TaskItem task={task} onToggle={() => {}} onDelete={onDelete} />);

    await user.click(screen.getByRole("button", { name: /delete/i }));

    expect(onDelete).toHaveBeenCalledWith(1);
  });

  test("отмечает задачу выполненной через checkbox", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<TaskItem task={task} onToggle={onToggle} onDelete={() => {}} />);

    await user.click(screen.getByRole("checkbox"));

    expect(onToggle).toHaveBeenCalledWith(1);
  });

  test("выполненная задача отображается с отмеченным checkbox", () => {
    render(<TaskItem task={{ ...task, completed: true }} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  test("состояние задачи меняется при клике на checkbox", async () => {
    const user = userEvent.setup();
    render(<StatefulItem />);
    const checkbox = screen.getByRole("checkbox");

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});

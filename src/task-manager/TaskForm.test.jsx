import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import TaskForm from "./TaskForm";

describe("TaskForm", () => {
  test("отображает поле ввода", () => {
    render(<TaskForm onAdd={() => {}} />);
    expect(screen.getByPlaceholderText("Add a new task...")).toBeInTheDocument();
  });

  test("отображает кнопку Add", () => {
    render(<TaskForm onAdd={() => {}} />);
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
  });

  test("добавляет задачу: ввод текста и нажатие Add", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    await user.type(screen.getByPlaceholderText("Add a new task..."), "Buy milk");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith("Buy milk");
  });

  test("не добавляет пустую задачу и показывает ошибку", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Введите название задачи");
  });

  test("не добавляет задачу из одних пробелов", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);

    await user.type(screen.getByPlaceholderText("Add a new task..."), "   ");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  test("очищает поле после успешного добавления", async () => {
    const user = userEvent.setup();
    render(<TaskForm onAdd={() => {}} />);
    const input = screen.getByPlaceholderText("Add a new task...");

    await user.type(input, "Buy milk");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(input).toHaveValue("");
  });
});

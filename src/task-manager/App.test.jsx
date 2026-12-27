import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// Добавляет задачи через интерфейс, как это делает пользователь
async function addTasks(user, titles) {
  for (const title of titles) {
    await user.type(screen.getByPlaceholderText("Add a new task..."), title);
    await user.click(screen.getByRole("button", { name: "Add" }));
  }
}

describe("Task Manager: список задач", () => {
  test("пустой список показывает «Задач пока нет»", () => {
    render(<App />);
    expect(screen.getByText("Задач пока нет")).toBeInTheDocument();
  });

  test("добавляет задачу в список", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addTasks(user, ["Buy milk"]);

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Задач пока нет")).not.toBeInTheDocument();
  });

  test("отображает несколько задач", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addTasks(user, ["Task one", "Task two", "Task three"]);

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  test("удаляет задачу", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTasks(user, ["Task one", "Task two"]);

    await user.click(screen.getByRole("button", { name: "Delete Task one" }));

    expect(screen.queryByText("Task one")).not.toBeInTheDocument();
    expect(screen.getByText("Task two")).toBeInTheDocument();
  });
});

describe("Task Manager: фильтры", () => {
  // 3 задачи, вторая отмечена выполненной
  async function setup() {
    const user = userEvent.setup();
    render(<App />);
    await addTasks(user, ["Task one", "Task two", "Task three"]);
    await user.click(screen.getByRole("checkbox", { name: "Task two" }));
    return user;
  }

  test("All отображает все задачи", async () => {
    const user = await setup();
    await user.click(screen.getByRole("button", { name: "Active" }));
    await user.click(screen.getByRole("button", { name: "All" }));

    expect(screen.getByText("Task one")).toBeInTheDocument();
    expect(screen.getByText("Task two")).toBeInTheDocument();
    expect(screen.getByText("Task three")).toBeInTheDocument();
  });

  test("Active отображает только невыполненные задачи", async () => {
    const user = await setup();
    await user.click(screen.getByRole("button", { name: "Active" }));

    expect(screen.getByText("Task one")).toBeInTheDocument();
    expect(screen.getByText("Task three")).toBeInTheDocument();
    expect(screen.queryByText("Task two")).not.toBeInTheDocument();
  });

  test("Completed отображает только выполненные задачи", async () => {
    const user = await setup();
    await user.click(screen.getByRole("button", { name: "Completed" }));

    expect(screen.getByText("Task two")).toBeInTheDocument();
    expect(screen.queryByText("Task one")).not.toBeInTheDocument();
    expect(screen.queryByText("Task three")).not.toBeInTheDocument();
  });
});

describe("Task Manager: пользовательский сценарий", () => {
  test("полный путь: добавить, выполнить, отфильтровать, удалить", async () => {
    const user = userEvent.setup();
    render(<App />);

    // 1–3. Открывает приложение, добавляет задачу, видит её в списке
    await addTasks(user, ["Learn React Testing"]);
    expect(screen.getByText("Learn React Testing")).toBeInTheDocument();

    // 4. Отмечает выполненной
    await user.click(screen.getByRole("checkbox", { name: "Learn React Testing" }));
    expect(screen.getByRole("checkbox", { name: "Learn React Testing" })).toBeChecked();

    // 5–6. Переключается на Completed, задача отображается
    await user.click(screen.getByRole("button", { name: "Completed" }));
    expect(screen.getByText("Learn React Testing")).toBeInTheDocument();

    // 7–8. Удаляет задачу, она исчезает
    await user.click(screen.getByRole("button", { name: "Delete Learn React Testing" }));
    expect(screen.queryByText("Learn React Testing")).not.toBeInTheDocument();

    // 9–10. Переключается на All, список пуст
    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Задач пока нет")).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import TaskFilter from "./TaskFilter";

describe("TaskFilter", () => {
  test("отображает кнопки All, Active и Completed", () => {
    render(<TaskFilter filter="All" onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Active" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Completed" })).toBeInTheDocument();
  });

  test("помечает выбранный фильтр как активный", () => {
    render(<TaskFilter filter="Active" onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Active" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
  });

  test("сообщает о выборе фильтра", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TaskFilter filter="All" onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Active" }));
    await user.click(screen.getByRole("button", { name: "Completed" }));

    expect(onChange).toHaveBeenNthCalledWith(1, "Active");
    expect(onChange).toHaveBeenNthCalledWith(2, "Completed");
  });
});

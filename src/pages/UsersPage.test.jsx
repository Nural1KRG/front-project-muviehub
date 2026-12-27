import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import UsersPage from "./UsersPage";

const users = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "leanne@example.com", phone: "1-770-736-8031", company: { name: "Romaguera-Crona" } },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "ervin@example.com", phone: "010-692-6593", company: { name: "Deckow-Crist" } },
  { id: 3, name: "Clementine Bauch", username: "Samantha", email: "clementine@example.com", phone: "1-463-123-4447", company: { name: "Romaguera-Jacobson" } },
];

const okResponse = { ok: true, json: async () => users };

function renderPage() {
  return render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>
  );
}

describe("UsersPage (API замокан)", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("Loading: пока идёт запрос отображается «Загрузка...»", () => {
    fetchMock.mockReturnValue(new Promise(() => {})); // запрос никогда не завершается
    renderPage();
    expect(screen.getByText("Загрузка...")).toBeInTheDocument();
  });

  test("Success: после загрузки отображаются пользователи", async () => {
    fetchMock.mockResolvedValue(okResponse);
    renderPage();

    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Clementine Bauch")).toBeInTheDocument();
    expect(screen.queryByText("Загрузка...")).not.toBeInTheDocument();
  });

  test("Error: при сбое сети отображается сообщение об ошибке", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderPage();

    expect(await screen.findByText(/Не удалось связаться с сервером/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Повторить запрос" })).toBeInTheDocument();
  });

  test("Error: HTTP-ошибка отображается с кодом ответа", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });
    renderPage();

    expect(await screen.findByText("Ошибка сервера: 500")).toBeInTheDocument();
  });

  test("Поиск: после ввода имени остаётся только подходящий пользователь", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(okResponse);
    renderPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByPlaceholderText("Поиск по имени..."), "Ervin");

    // Поиск срабатывает с задержкой 500 мс (useDebounce), поэтому ждём обновления списка
    await waitFor(() => expect(screen.queryByText("Leanne Graham")).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.queryByText("Clementine Bauch")).not.toBeInTheDocument();
  });

  test("Поиск: если никто не найден, показывается «Пользователи не найдены»", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(okResponse);
    renderPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByPlaceholderText("Поиск по имени..."), "zzz");

    expect(await screen.findByText("Пользователи не найдены", {}, { timeout: 2000 })).toBeInTheDocument();
  });

  test("Повторный запрос: кнопка «Повторить запрос» после ошибки загружает пользователей", async () => {
    const user = userEvent.setup();
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(okResponse);
    renderPage();

    await user.click(await screen.findByRole("button", { name: "Повторить запрос" }));

    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

import { createAccount, checkCredentials } from "../services/accounts";

const AuthContext = createContext(null);
const STORAGE_KEY = "user";

function readSavedUser() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" && saved.name ? saved : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Пользователь восстанавливается из localStorage сразу при создании state
  const [user, setUser] = useState(readSavedUser);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // localStorage недоступен
    }
  }, [user]);

  // login делает пользователя текущим (сессия). Пароль в объект пользователя не попадает.
  const login = useCallback(({ password, ...userData }) => { // eslint-disable-line no-unused-vars
    setUser({
      role: "Member",
      avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(userData.name)}/80/80`,
      ...userData,
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  // Изменение данных текущего пользователя (например, имени в настройках)
  const updateUser = useCallback((changes) => setUser((prev) => (prev ? { ...prev, ...changes } : prev)), []);

  // Регистрация только создаёт аккаунт, текущим пользователем он не становится
  const register = useCallback((formData) => createAccount(formData), []);
  // Проверка email и пароля среди зарегистрированных аккаунтов: профиль или null
  const verifyCredentials = useCallback((email, password) => checkCredentials(email, password), []);

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout, updateUser, register, verifyCredentials }),
    [user, login, logout, updateUser, register, verifyCredentials]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}

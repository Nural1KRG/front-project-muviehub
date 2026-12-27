import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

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

  // login принимает данные пользователя ({ name, email, ... }) и дополняет недостающие поля
  const login = useCallback((userData) => {
    setUser({
      role: "Member",
      avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(userData.name)}/80/80`,
      ...userData,
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout]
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

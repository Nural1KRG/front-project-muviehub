// Безопасная работа с localStorage: ошибки (приватный режим, битый JSON) не ломают приложение

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage недоступен — данные просто не сохранятся
  }
}

export function removeKey(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // localStorage недоступен
  }
}

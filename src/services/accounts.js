// Демонстрационное хранилище аккаунтов в localStorage (в проекте нет backend).
// Пароль не хранится: сохраняется только соль и хеш PBKDF2-SHA256 (Web Crypto).
// ВАЖНО: это учебная имитация. Данные лежат в браузере пользователя, любой скрипт на странице
// может их прочитать, а подключиться к ним «снаружи» нельзя. Настоящая безопасность возможна только на сервере.

const STORAGE_KEY = "accounts";
const ITERATIONS = 100000;

const toBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const normalizeEmail = (email) => email.trim().toLowerCase();

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Web Crypto недоступен (нужен https или localhost)");
  }
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" }, key, 256);
  return toBase64(new Uint8Array(bits));
}

function readAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

// Данные для интерфейса и сессии — без соли и хеша
function toProfile(account) {
  const { salt, hash, ...profile } = account; // eslint-disable-line no-unused-vars
  return profile;
}

// Создаёт аккаунт. Возвращает { ok: true } или { ok: false, error: "duplicate" | "storage" | "crypto" }
export async function createAccount({ password, ...profile }) {
  const email = normalizeEmail(profile.email);
  const accounts = readAccounts();
  if (Object.hasOwn(accounts, email)) {
    return { ok: false, error: "duplicate" };
  }
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await hashPassword(password, salt);
    accounts[email] = { ...profile, email, salt: toBase64(salt), hash };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message.startsWith("Web Crypto") ? "crypto" : "storage" };
  }
}

// Проверяет email и пароль. Возвращает профиль (без пароля и хеша) или null
export async function checkCredentials(email, password) {
  const account = readAccounts()[normalizeEmail(email)];
  if (!account) return null;
  try {
    const hash = await hashPassword(password, fromBase64(account.salt));
    return hash === account.hash ? toProfile(account) : null;
  } catch {
    return null;
  }
}

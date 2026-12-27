// Правила проверки форм. Каждая функция возвращает объект { поле: "сообщение" } только для неверных полей.

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Введите email";
  else if (!isValidEmail(email)) errors.email = "Введите корректный email";
  if (!password) errors.password = "Введите пароль";
  return errors;
}

export function validateRegistration(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Введите имя";
  if (!data.email.trim()) errors.email = "Введите email";
  else if (!isValidEmail(data.email)) errors.email = "Введите корректный email";
  if (data.password.length < 6) errors.password = "Пароль должен содержать минимум 6 символов";
  if (data.age === "" || Number(data.age) < 18) errors.age = "Возраст должен быть не меньше 18 лет";
  if (!data.country) errors.country = "Выберите страну";
  if (!data.gender) errors.gender = "Выберите пол";
  if (data.skills.length === 0) errors.skills = "Выберите хотя бы один жанр";
  return errors;
}

export function validateSettings({ name }) {
  const errors = {};
  if (!name.trim()) errors.name = "Введите имя";
  return errors;
}

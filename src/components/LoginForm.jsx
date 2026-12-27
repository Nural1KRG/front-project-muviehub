import { useState } from "react";

// Форма входа: только email и пароль. Сервера нет, поэтому проверяется лишь формат данных;
// пароль никуда не сохраняется и не передаётся дальше — в onSubmit уходят только данные профиля.
function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Введите корректный email";
    if (!password) found.password = "Введите пароль";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const trimmed = email.trim();
    onSubmit({ name: trimmed.split("@")[0], email: trimmed });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" />
      {errors.email && <p className="form-error" role="alert">{errors.email}</p>}
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" aria-label="Пароль" autoComplete="current-password" />
      {errors.password && <p className="form-error" role="alert">{errors.password}</p>}
      <button type="submit" className="btn btn-primary">Войти</button>
    </form>
  );
}
export default LoginForm;

import { useState } from "react";

// Форма входа: только email и пароль. onSubmit(email, password) — асинхронная проверка аккаунта,
// возвращает текст ошибки (например, «Неверный email или пароль») или null при успехе.
function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = {};
    if (!email.trim()) found.email = "Введите email";
    if (!password) found.password = "Введите пароль";
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    setIsSubmitting(true);
    const error = await onSubmit(email.trim(), password);
    if (error) {
      setFormError(error);
      setIsSubmitting(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" />
      {errors.email && <p className="form-error" role="alert">{errors.email}</p>}
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" aria-label="Пароль" autoComplete="current-password" />
      {errors.password && <p className="form-error" role="alert">{errors.password}</p>}
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Войти</button>
    </form>
  );
}
export default LoginForm;

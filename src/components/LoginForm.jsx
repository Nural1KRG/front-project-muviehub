import { useState } from "react";
import Button from "./Button";
import { user as demoUser } from "../data/users";

// Форма входа (учебная, без сервера): проверяет поля и передаёт данные в onSubmit
function LoginForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Введите имя");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Введите корректный email");
      return;
    }
    onSubmit({ name: name.trim(), email: email.trim() });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя" aria-label="Имя" />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary">Войти</button>
      <Button text="Войти как демо-пользователь" variant="outline" onClick={() => onSubmit(demoUser)} />
    </form>
  );
}
export default LoginForm;

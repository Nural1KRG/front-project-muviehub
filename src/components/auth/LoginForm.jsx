import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { validateLogin } from "../../utils/validation";

// Форма входа: только email и пароль. onSubmit(email, password) — асинхронная проверка аккаунта,
// возвращает текст ошибки (например, «Неверный email или пароль») или null при успехе.
function LoginForm({ onSubmit }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Один обработчик для обоих полей: поле определяется по атрибуту name
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateLogin(formData);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    setIsSubmitting(true);
    const error = await onSubmit(formData.email.trim(), formData.password);
    if (error) {
      setFormError(error);
      setIsSubmitting(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} autoComplete="email" />
      <Input label="Пароль" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} autoComplete="current-password" />
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <Button type="submit" isDisabled={isSubmitting}>Войти</Button>
    </form>
  );
}
export default LoginForm;

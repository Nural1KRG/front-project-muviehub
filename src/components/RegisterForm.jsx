import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const countries = ["Казахстан", "Россия", "Беларусь", "Узбекистан", "Другая страна"];
const genders = ["Мужской", "Женский"];
// Поле skills из задания в интерфейсе — «Любимые жанры»
const genresList = ["Боевик", "Комедия", "Фантастика", "Ужасы", "Драма", "Приключения", "Триллер", "Анимация"];

const initialData = {
  name: "",
  email: "",
  password: "",
  age: "",
  country: "",
  gender: "",
  skills: [],
  about: "",
};

// Возвращает объект { поле: "сообщение" } только для полей, не прошедших проверку
function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Введите имя";
  if (!data.email.trim()) errors.email = "Введите email";
  else if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = "Введите корректный email";
  if (data.password.length < 6) errors.password = "Пароль должен содержать минимум 6 символов";
  if (data.age === "" || Number(data.age) < 18) errors.age = "Возраст должен быть не меньше 18 лет";
  if (!data.country) errors.country = "Выберите страну";
  if (!data.gender) errors.gender = "Выберите пол";
  if (data.skills.length === 0) errors.skills = "Выберите хотя бы один жанр";
  return errors;
}

function RegisterForm() {
  const { register } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null); // null — успешной отправки ещё не было

  // Любое изменение данных делает прошлый результат устаревшим; ошибка изменённого поля перепроверяется
  const applyChange = (nextData, field) => {
    setFormData(nextData);
    setSubmittedData(null);
    if (errors[field]) {
      const fieldError = validate(nextData)[field];
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) next[field] = fieldError;
        else delete next[field];
        return next;
      });
    }
  };

  // Общий обработчик для name, email, password, age, country, gender, about (по атрибуту name)
  const handleChange = (event) => {
    const { name, value } = event.target;
    applyChange({ ...formData, [name]: value }, name);
  };

  // Отдельная обработка checkbox: добавляет или убирает жанр в массиве
  const handleSkillChange = (event) => {
    const { value, checked } = event.target;
    const skills = checked ? [...formData.skills, value] : formData.skills.filter((s) => s !== value);
    applyChange({ ...formData, skills }, "skills");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const foundErrors = validate(formData);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      setSubmittedData(null);
      return;
    }
    // Создаём аккаунт (пароль хешируется внутри); успех показываем только после результата
    setIsSubmitting(true);
    const result = await register(formData);
    setIsSubmitting(false);
    if (!result.ok) {
      setSubmittedData(null);
      setErrors(
        result.error === "duplicate"
          ? { email: "Этот email уже зарегистрирован" }
          : { form: "Не удалось создать аккаунт в этом браузере. Попробуйте открыть сайт через localhost или https." }
      );
      return;
    }
    const { password, ...safeData } = formData; // пароль в результат не попадает
    setSubmittedData(safeData);
  };

  // Один сброс для «Сбросить» и «Очистить форму»
  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
    setSubmittedData(null);
  };

  const error = (field) => errors[field] && <p className="form-error" role="alert">{errors[field]}</p>;

  return (
    <div className="register">
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <label>
          Имя
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
          {error("name")}
        </label>

        <label>
          Email
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
          {error("email")}
        </label>

        <label>
          Пароль
          <input type="password" name="password" value={formData.password} onChange={handleChange} autoComplete="new-password" />
          {error("password")}
        </label>

        <label>
          Возраст
          <input type="number" name="age" value={formData.age} onChange={handleChange} min="0" />
          {error("age")}
        </label>

        <label>
          Страна
          <select name="country" value={formData.country} onChange={handleChange}>
            <option value="">Выберите страну</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {error("country")}
        </label>

        <fieldset>
          <legend>Пол</legend>
          <div className="choices">
            {genders.map((g) => (
              <label key={g} className="choice">
                <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} />
                {g}
              </label>
            ))}
          </div>
          {error("gender")}
        </fieldset>

        <fieldset>
          <legend>Любимые жанры</legend>
          <div className="choices">
            {genresList.map((s) => (
              <label key={s} className="choice">
                <input type="checkbox" name="skills" value={s} checked={formData.skills.includes(s)} onChange={handleSkillChange} />
                {s}
              </label>
            ))}
          </div>
          {error("skills")}
        </fieldset>

        <label>
          Какой ваш любимый фильм и почему?
          <textarea name="about" rows="4" placeholder="Необязательно" value={formData.about} onChange={handleChange} />
        </label>

        {error("form")}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Зарегистрироваться</button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>Сбросить</button>
        </div>
      </form>

      {submittedData && (
        <div className="register-result">
          <p className="form-success" role="status">Форма успешно отправлена</p>
          <h2>Профиль пользователя</h2>
          <dl>
            <dt>Имя</dt><dd>{submittedData.name}</dd>
            <dt>Email</dt><dd>{submittedData.email}</dd>
            <dt>Возраст</dt><dd>{submittedData.age}</dd>
            <dt>Страна</dt><dd>{submittedData.country}</dd>
            <dt>Пол</dt><dd>{submittedData.gender}</dd>
            <dt>Любимые жанры</dt><dd>{submittedData.skills.join(", ")}</dd>
            <dt>Любимый фильм</dt><dd>{submittedData.about.trim() || "Не указан"}</dd>
          </dl>
          <p className="form-note">Аккаунт создан. Теперь можно <Link to="/login">войти</Link> с этим email и паролем.</p>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>Очистить форму</button>
        </div>
      )}
    </div>
  );
}
export default RegisterForm;

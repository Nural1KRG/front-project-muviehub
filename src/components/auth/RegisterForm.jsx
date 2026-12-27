import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";
import { useAuth } from "../../context/AuthContext";
import { validateRegistration } from "../../utils/validation";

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

function RegisterForm() {
  const { register } = useAuth();
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null); // null — успешной отправки ещё не было
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Любое изменение данных делает прошлый результат устаревшим; ошибка изменённого поля перепроверяется
  const applyChange = (nextData, field) => {
    setFormData(nextData);
    setSubmittedData(null);
    if (errors[field]) {
      const fieldError = validateRegistration(nextData)[field];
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
    const foundErrors = validateRegistration(formData);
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

  return (
    <div className="register">
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <Input label="Имя" type="text" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
        <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
        <Input label="Пароль" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} autoComplete="new-password" />
        <Input label="Возраст" type="number" name="age" min="0" value={formData.age} onChange={handleChange} error={errors.age} />
        <Select label="Страна" name="country" value={formData.country} onChange={handleChange} error={errors.country} options={countries} placeholder="Выберите страну" />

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
          {errors.gender && <p className="form-error" role="alert">{errors.gender}</p>}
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
          {errors.skills && <p className="form-error" role="alert">{errors.skills}</p>}
        </fieldset>

        <Input as="textarea" label="Какой ваш любимый фильм и почему?" name="about" rows="4" placeholder="Необязательно" value={formData.about} onChange={handleChange} />

        {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
        <div className="form-actions">
          <Button type="submit" isDisabled={isSubmitting}>Зарегистрироваться</Button>
          <Button variant="outline" onClick={handleReset}>Сбросить</Button>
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
          <Button variant="secondary" onClick={handleReset}>Очистить форму</Button>
        </div>
      )}
    </div>
  );
}
export default RegisterForm;

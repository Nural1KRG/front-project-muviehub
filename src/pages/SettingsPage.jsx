import { useState } from "react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import { validateSettings } from "../utils/validation";

// Вложенный маршрут /profile/settings: имя и тема оформления (controlled-форма)
function SettingsPage() {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: user.name, theme });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateSettings(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    updateUser({ name: formData.name.trim() });
    setTheme(formData.theme);
    showToast("Настройки сохранены");
  };

  const handleReset = () => {
    setFormData({ name: user.name, theme });
    setErrors({});
  };

  return (
    <form className="register-form" onSubmit={handleSubmit} noValidate>
      <Input label="Имя" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
      <fieldset>
        <legend>Тема оформления</legend>
        <div className="choices">
          {[["light", "Светлая"], ["dark", "Тёмная"]].map(([value, label]) => (
            <label key={value} className="choice">
              <input type="radio" name="theme" value={value} checked={formData.theme === value} onChange={handleChange} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form-actions">
        <Button type="submit">Сохранить</Button>
        <Button variant="outline" onClick={handleReset}>Сбросить</Button>
      </div>
    </form>
  );
}
export default SettingsPage;

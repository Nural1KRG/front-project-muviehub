import { useState } from "react";
import DynamicField from "./DynamicField";
import { useForm } from "./FormContext";

// Форма так, как её увидит конечный пользователь. showSubmit включает кнопки Submit и Reset (режим Preview)
function FormPreview({ showSubmit = false }) {
  const { fields, values, resetForm, validateForm } = useForm();
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      setSubmitted(null);
      return;
    }
    // Объект со всеми введёнными значениями: { "Название поля": значение }
    const result = {};
    fields.forEach((f) => {
      const raw = values[f.id] ?? "";
      result[f.name] = f.type === "number" && raw !== "" ? Number(raw) : raw;
    });
    setSubmitted(result);
  };

  const handleReset = () => {
    resetForm();
    setSubmitted(null);
  };

  return (
    <form className="fb-preview" onSubmit={handleSubmit} noValidate>
      {fields.length === 0 && <p className="status">В форме пока нет полей</p>}
      {fields.map((field) => (
        <DynamicField key={field.id} field={field} />
      ))}
      {showSubmit && (
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>Reset</button>
        </div>
      )}
      {submitted && (
        <div className="register-result">
          <p className="form-success" role="status">Форма отправлена</p>
          <pre data-testid="submitted">{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </form>
  );
}
export default FormPreview;

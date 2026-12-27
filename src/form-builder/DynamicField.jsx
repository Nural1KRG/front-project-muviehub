import Input from "./Input";
import { useForm } from "./FormContext";

// Выбирает нужный элемент по настройкам поля (type): text, email, number или select
function DynamicField({ field }) {
  const { values, errors, updateValue } = useForm();
  const value = values[field.id] ?? "";
  const error = errors[field.id];
  const inputId = `field-${field.id}`;

  return (
    <div className="fb-field">
      <label htmlFor={inputId}>
        {field.name}
        {field.required && <span className="fb-required"> *</span>}
      </label>
      {field.type === "select" ? (
        <select id={inputId} className="fb-input" value={value} onChange={(e) => updateValue(field.id, e.target.value)}>
          <option value="">Выберите...</option>
          {field.options.filter((o) => o.trim() !== "").map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : (
        <Input id={inputId} type={field.type} value={value} onChange={(e) => updateValue(field.id, e.target.value)} />
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}
export default DynamicField;

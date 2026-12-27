import { forwardRef, useId } from "react";

// Универсальное поле. Работает и как controlled (value + onChange), и как uncontrolled (defaultValue).
// label и error необязательны: без label возвращается «голое» поле. as="textarea" делает многострочное поле.
const Input = forwardRef(function Input({ label, error, id, value, defaultValue, as: Tag = "input", className = "", ...rest }, ref) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const valueProps = value !== undefined ? { value } : { defaultValue };

  const control = (
    <Tag
      ref={ref}
      id={inputId}
      className={`input ${error ? "input-error" : ""} ${className}`.trim()}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${inputId}-error` : undefined}
      {...valueProps}
      {...rest}
    />
  );
  if (!label) return control;

  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      {control}
      {error && <p id={`${inputId}-error`} className="form-error" role="alert">{error}</p>}
    </div>
  );
});
export default Input;

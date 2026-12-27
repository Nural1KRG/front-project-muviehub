import { forwardRef, useId } from "react";

// Выпадающий список. options — массив строк или объектов { value, label }; placeholder — пустой первый вариант.
const Select = forwardRef(function Select({ label, error, id, options, placeholder, className = "", ...rest }, ref) {
  const autoId = useId();
  const selectId = id ?? autoId;

  const control = (
    <select
      ref={ref}
      id={selectId}
      className={`input ${error ? "input-error" : ""} ${className}`.trim()}
      aria-invalid={error ? true : undefined}
      {...rest}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => {
        const { value, label: text } = typeof option === "string" ? { value: option, label: option } : option;
        return <option key={value} value={value}>{text}</option>;
      })}
    </select>
  );
  if (!label) return control;

  return (
    <div className="field">
      <label htmlFor={selectId}>{label}</label>
      {control}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
});
export default Select;

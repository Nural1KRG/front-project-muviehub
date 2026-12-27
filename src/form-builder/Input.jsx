import { forwardRef } from "react";

// Универсальный input. Controlled: передан value (+ onChange). Uncontrolled: передан defaultValue.
const Input = forwardRef(function Input({ value, defaultValue, onChange, type = "text", ...rest }, ref) {
  const valueProps = value !== undefined ? { value } : { defaultValue };
  return <input ref={ref} type={type} className="fb-input" onChange={onChange} {...valueProps} {...rest} />;
});
export default Input;

// Универсальная кнопка. variant: "primary" | "secondary" | "outline" | "danger".
// Подпись можно передать через children или через text (так было в Lab 2); блокировка — disabled или isDisabled.
function Button({ children, text, variant = "primary", disabled = false, isDisabled = false, type = "button", onClick, ...rest }) {
  return (
    <button type={type} className={`btn btn-${variant}`} disabled={disabled || isDisabled} onClick={onClick} {...rest}>
      {children ?? text}
    </button>
  );
}
export default Button;

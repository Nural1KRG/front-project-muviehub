// Задание 1. text — подпись, variant — стиль, isDisabled — boolean Prop, onClick — функция из родителя
function Button({ text, variant = "primary", isDisabled = false, onClick }) {
  return (
    <button className={`btn btn-${variant}`} disabled={isDisabled} onClick={onClick}>
      {text}
    </button>
  );
}
export default Button;

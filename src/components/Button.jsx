
function Button({ text, variant = "primary", isDisabled = false, onClick }) {
  return (
    <button className={`btn btn-${variant}`} disabled={isDisabled} onClick={onClick}>
      {text}
    </button>
  );
}
export default Button;

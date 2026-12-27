import Button from "./Button";

function Modal({ isOpen, title, onClose, children }) {
  if (!isOpen) {
    return null;
  }
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
        <Button text="Закрыть" variant="secondary" onClick={onClose} />
      </div>
    </div>
  );
}
export default Modal;

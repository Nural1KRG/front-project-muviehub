// Модальное окно. Открыто или закрыто — решает родитель (isOpen), содержимое тоже передаёт родитель (children)
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null;
  }
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
export default Modal;

import { useRef, useEffect } from "react";
import Button from "./Button";

// Модальное окно. Открыто или закрыто — решает родитель (isOpen), содержимое тоже передаёт родитель (children).
// Закрывается крестиком, кнопкой Close, кликом вне окна и клавишей Escape (useEffect с cleanup).
function Modal({ isOpen, title, onClose, children }) {
  const modalRef = useRef(null);

  // Escape. Запускается при открытии/закрытии; cleanup снимает keydown-listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Клик вне окна. setTimeout(0) нужен, чтобы тот самый клик, который открыл окно,
  // не закрыл его сразу же; cleanup очищает и таймер, и listener
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    const timer = setTimeout(() => document.addEventListener("click", handleClickOutside), 0);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }
  return (
    <div className="overlay">
      <div className="modal" ref={modalRef} role="dialog" aria-modal="true" aria-label={title}>
        <button className="modal-x" onClick={onClose} aria-label="Закрыть">✕</button>
        <h2>{title}</h2>
        {children}
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </div>
    </div>
  );
}
export default Modal;

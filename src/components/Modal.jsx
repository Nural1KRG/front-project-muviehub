import { useRef, useEffect } from "react";
import Button from "./Button";

// Lab 2: условный рендеринг (isOpen), children, onClose через Props.
// Lab 3: открывается/закрывается состоянием isModalOpen из App; добавлен крестик.
// Lab 4: закрытие по клику вне окна и по Escape (два useEffect с cleanup).
function Modal({ isOpen, title, onClose, children }) {
  const modalRef = useRef(null);

  // Lab 4 · Задание 11: Escape. Запускается при открытии/закрытии; cleanup снимает keydown-listener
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

  // Lab 4 · Задание 8: клик вне окна. setTimeout(0) нужен, чтобы тот самый клик, который открыл окно,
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
        <Button text="Close" variant="secondary" onClick={onClose} />
      </div>
    </div>
  );
}
export default Modal;

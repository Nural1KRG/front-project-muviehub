// Lab 4 · Задание 12. Всплывающее уведомление. Скрытием через 3 секунды управляет useEffect в App.
function Toast({ message }) {
  return <div className="toast" role="status">✓ {message}</div>;
}
export default Toast;

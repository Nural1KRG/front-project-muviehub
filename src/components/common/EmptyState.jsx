// Пустое состояние: заголовок, пояснение и (необязательно) действие в children
function EmptyState({ title, message, children }) {
  return (
    <div className="empty-page">
      {title && <h2>{title}</h2>}
      {message && <p>{message}</p>}
      {children}
    </div>
  );
}
export default EmptyState;

import Button from "./Button";

// Сообщение об ошибке. Если передан onRetry, показывается кнопка повторного запроса.
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="empty-page" role="alert">
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>Повторить запрос</Button>}
    </div>
  );
}
export default ErrorMessage;

// Индикатор загрузки
function Loader({ label = "Загрузка..." }) {
  return (
    <p className="status" role="status">
      <span className="spinner" aria-hidden="true" />
      {label}
    </p>
  );
}
export default Loader;

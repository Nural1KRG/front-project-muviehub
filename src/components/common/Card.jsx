// Карточка-контейнер: заголовок и размер задаются props, содержимое — любое (children)
function Card({ title, size = "medium", className = "", children }) {
  return (
    <section className={`card card-${size} ${className}`.trim()}>
      {title && <h3>{title}</h3>}
      <div>{children}</div>
    </section>
  );
}
export default Card;

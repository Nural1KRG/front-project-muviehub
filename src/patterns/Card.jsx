// Карточка-контейнер: заголовок и размер задаются props, содержимое — любое (children)
function Card({ title, size = "medium", children }) {
  return (
    <section className={`pcard pcard-${size}`}>
      {title && <h3>{title}</h3>}
      <div>{children}</div>
    </section>
  );
}
export default Card;

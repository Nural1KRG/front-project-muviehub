// Задание 12. Один отзыв пользователя
function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <figure className="testimonial">
      <blockquote>{text}</blockquote>
      <figcaption>
        <img src={avatar} alt={authorName} />
        <div><strong>{authorName}</strong><small>{authorRole}</small></div>
        <time>{date}</time>
      </figcaption>
    </figure>
  );
}
export default TestimonialCard;

// Задание 4. label — текст (жанр), colorScheme — green | red | yellow
function Badge({ label, colorScheme = "green" }) {
  return <span className={`badge badge-${colorScheme}`}>{label}</span>;
}
export default Badge;

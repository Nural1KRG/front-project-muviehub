import { NavLink } from "react-router-dom";

// NavLink сам определяет активную ссылку (isActive) и не перезагружает страницу.
// end нужен для "/", иначе «Главная» была бы активной на всех страницах.
// badges — необязательный объект { "/путь": число }: число показывается рядом со ссылкой (избранное, корзина).
function Navigation({ navItems, badges = {} }) {
  return (
    <nav className="nav" aria-label="Главное меню">
      {navItems.map((item) => (
        <NavLink
          key={item.id}
          to={item.link}
          end={item.link === "/"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {item.label}
          {badges[item.link] > 0 && <span className="nav-badge" aria-label={`Всего: ${badges[item.link]}`}>{badges[item.link]}</span>}
        </NavLink>
      ))}
    </nav>
  );
}
export default Navigation;

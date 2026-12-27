import { NavLink } from "react-router-dom";

// NavLink сам определяет активную ссылку (isActive) и не перезагружает страницу.
// end нужен для "/", иначе «Главная» была бы активной на всех страницах.
function Navigation({ navItems }) {
  return (
    <nav className="nav">
      {navItems.map((item) => (
        <NavLink
          key={item.id}
          to={item.link}
          end={item.link === "/"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
export default Navigation;

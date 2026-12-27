import { NavLink, Outlet } from "react-router-dom";
import Container from "../components/common/Container";
import Badge from "../components/common/Badge";
import { useAuth } from "../context/AuthContext";
import usePageTitle from "../hooks/usePageTitle";

const tabs = [
  { to: "/profile", label: "Обзор", end: true },
  { to: "/profile/orders", label: "Заказы" },
  { to: "/profile/settings", label: "Настройки" },
];

// Родительский маршрут /profile: шапка профиля + <Outlet /> для вложенных страниц (обзор, заказы, настройки)
function ProfilePage() {
  const { user } = useAuth();
  usePageTitle("MovieHub — Profile");

  if (!user) return null;
  return (
    <Container maxWidth="1200px">
      <section>
        <div className="profile-card">
          <img src={user.avatarUrl} alt={user.name} />
          <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <Badge label={user.role} colorScheme="green" />
          </div>
        </div>
        <nav className="tabs" aria-label="Разделы профиля">
          {tabs.map((tab) => (
            <NavLink key={tab.to} to={tab.to} end={tab.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {tab.label}
            </NavLink>
          ))}
        </nav>
        <Outlet />
      </section>
    </Container>
  );
}
export default ProfilePage;

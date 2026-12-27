import { useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Container from "../components/Container";
import Badge from "../components/Badge";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

// Родительский маршрут /profile: общая шапка профиля + <Outlet /> для вложенных страниц
function ProfilePage() {
  const { user } = useAuth();
  const { totalCount } = useFavorites();

  useEffect(() => {
    document.title = "MovieHub — Profile";
  }, []);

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
        <nav className="tabs">
          <NavLink to="/profile" end className={({ isActive }) => (isActive ? "active" : "")}>Обзор</NavLink>
          <NavLink to="/profile/favorites" className={({ isActive }) => (isActive ? "active" : "")}>Избранное ({totalCount})</NavLink>
        </nav>
        <Outlet />
      </section>
    </Container>
  );
}

// Вложенный маршрут по умолчанию (index) для /profile
export function ProfileOverview() {
  const { user } = useAuth();
  const { totalCount } = useFavorites();
  return (
    <div className="prose">
      <p>Добро пожаловать, {user.name}! В избранном фильмов: {totalCount}.</p>
      <p><Link to="/movies" className="btn btn-outline">Перейти в каталог</Link></p>
    </div>
  );
}
export default ProfilePage;

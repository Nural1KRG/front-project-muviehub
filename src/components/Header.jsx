import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import Navigation from "./Navigation";
import UserProfile from "./UserProfile";
import Button from "./Button";
import { navItems } from "../data/movies";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

// Header берёт тему, пользователя и избранное из контекстов, а переходы делает через Link / NavLink
function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalCount, clearFavorites } = useFavorites();
  const navigate = useNavigate();

  // Lab 4 · Задание 7: isMobile — ширина окна < 768; isMenuOpen — открыто ли мобильное меню
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // useNavigate: сначала выходим, затем переходим на главную (на защищённой странице гость остался бы без доступа)
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <Link to="/" aria-label="MovieHub — на главную">
        <Logo src="/logo.svg" altText="MovieHub" width={150} height={40} />
      </Link>

      {isMobile ? (
        <button className="burger" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-label="Меню">
          {isMenuOpen ? "✕" : "☰"}
        </button>
      ) : (
        <Navigation navItems={navItems} />
      )}

      <div className="header-right">
        <span className="fav-counter">❤️ Favorites: {totalCount}</span>
        {totalCount > 0 && (
          <button className="fav-clear" onClick={clearFavorites}>Clear</button>
        )}
        <Button text={isDarkMode ? "☀️ Light" : "🌙 Dark"} variant="secondary" onClick={toggleTheme} />
        {isAuthenticated ? (
          <>
            <Link to="/profile" className="profile-link" aria-label="Профиль">
              <UserProfile user={user} />
            </Link>
            <Button text="Выйти" variant="outline" onClick={handleLogout} />
          </>
        ) : (
          <>
            <Link to="/register" className="btn btn-outline">Регистрация</Link>
            <Link to="/login" className="btn btn-primary">Войти</Link>
          </>
        )}
      </div>

      {isMobile && isMenuOpen && (
        <div className="mobile-menu" onClick={() => setIsMenuOpen(false)}>
          <Navigation navItems={navItems} />
        </div>
      )}
    </header>
  );
}
export default Header;

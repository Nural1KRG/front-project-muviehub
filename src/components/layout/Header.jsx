import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../common/Logo";
import Button from "../common/Button";
import Navigation from "./Navigation";
import UserProfile from "./UserProfile";
import { navItems } from "../../data/movies";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useCart } from "../../context/CartContext";

// Header берёт тему, пользователя, избранное и корзину из контекстов, а переходы делает через Link / NavLink
function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalCount: favoritesCount } = useFavorites();
  const { totalItems: cartCount } = useCart();
  const navigate = useNavigate();

  // isMobile — ширина окна < 768; isMenuOpen — открыто ли мобильное меню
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

  // Сначала выходим, затем переходим на главную (на защищённой странице гость остался бы без доступа)
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const badges = { "/favorites": favoritesCount, "/cart": cartCount };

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
        <Navigation navItems={navItems} badges={badges} />
      )}

      <div className="header-right">
        <Button variant="secondary" onClick={toggleTheme}>{isDarkMode ? "☀️ Light" : "🌙 Dark"}</Button>
        {isAuthenticated ? (
          <>
            <Link to="/profile" className="profile-link" aria-label="Профиль">
              <UserProfile user={user} />
            </Link>
            <Button variant="outline" onClick={handleLogout}>Выйти</Button>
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
          <Navigation navItems={navItems} badges={badges} />
        </div>
      )}
    </header>
  );
}
export default Header;

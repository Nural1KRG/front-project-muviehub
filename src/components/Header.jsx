import { useState, useEffect, useCallback } from "react";
import Logo from "./Logo";
import Navigation from "./Navigation";
import UserProfile from "./UserProfile";
import Button from "./Button";
import Modal from "./Modal";
import LoginForm from "./LoginForm";
import { navItems } from "../data/movies";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

// Header берёт тему, пользователя и избранное напрямую из контекстов — через Props они сюда больше не передаются
function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();
  const { totalCount, clearFavorites } = useFavorites();

  // Lab 4 · Задание 7: isMobile — ширина окна < 768; isMenuOpen — открыто ли мобильное меню
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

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

  const closeLogin = useCallback(() => setIsLoginOpen(false), []);
  const handleLogin = (userData) => {
    login(userData);
    setIsLoginOpen(false);
  };

  return (
    <>
      <header className="header">
        <Logo src="/logo.svg" altText="MovieHub" width={150} height={40} />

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
              <UserProfile user={user} />
              <Button text="Выйти" variant="outline" onClick={logout} />
            </>
          ) : (
            <Button text="Войти" variant="primary" onClick={() => setIsLoginOpen(true)} />
          )}
        </div>

        {isMobile && isMenuOpen && (
          <div className="mobile-menu" onClick={() => setIsMenuOpen(false)}>
            <Navigation navItems={navItems} />
          </div>
        )}
      </header>

      {/* Вне <header>: у него backdrop-filter, из-за которого fixed-оверлей был бы ограничен его размерами */}
      <Modal isOpen={isLoginOpen} title="Вход в MovieHub" onClose={closeLogin}>
        <LoginForm onSubmit={handleLogin} />
      </Modal>
    </>
  );
}
export default Header;

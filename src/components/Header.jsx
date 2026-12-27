import { useState, useEffect } from "react";
import Logo from "./Logo";
import Navigation from "./Navigation";
import UserProfile from "./UserProfile";
import Button from "./Button";
import { navItems } from "../data/movies";
import { user } from "../data/users";

// Header вынесен из App (в Lab 2 он был прямо в App.jsx), чтобы собрать здесь тему, избранное и мобильное меню.
function Header({ isDarkMode, onToggleTheme, favoritesCount }) {
  // Lab 4 · Задание 7: isMobile — ширина окна < 768; isMenuOpen — открыто ли мобильное меню
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Один раз ([]) подписываемся на resize; cleanup удаляет listener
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

  return (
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
        <span className="fav-counter">❤️ Favorites: {favoritesCount}</span>
        <Button text={isDarkMode ? "☀️ Light" : "🌙 Dark"} variant="secondary" onClick={onToggleTheme} />
        <UserProfile user={user} />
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

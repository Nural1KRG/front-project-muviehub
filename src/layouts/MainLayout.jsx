import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import Toast from "../components/Toast";
import { useTheme } from "../context/ThemeContext";
import { useFavorites } from "../context/FavoritesContext";
import { socialLinks } from "../data/movies";

function MainLayout() {
  const { isDarkMode } = useTheme();
  const { toast } = useFavorites();
  const { pathname } = useLocation();

  // При переходе на другую страницу возвращаемся наверх
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={isDarkMode ? "app dark" : "app"}>
      <ScrollProgress />
      <Header />
      <main>
        <Outlet />
      </main>
      {toast && <Toast message={toast.message} />}
      <Footer copyrightText="© 2026 MovieHub. Учебный проект." socialLinks={socialLinks} />
    </div>
  );
}
export default MainLayout;

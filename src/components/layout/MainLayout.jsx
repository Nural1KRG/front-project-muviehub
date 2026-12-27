import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import Toast from "../common/Toast";
import { useTheme } from "../../context/ThemeContext";
import { useToast } from "../../context/ToastContext";
import { socialLinks } from "../../data/movies";

// Общий макет: Header, страница (Outlet) и Footer не дублируются на каждой странице
function MainLayout() {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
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

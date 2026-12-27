import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import FavoritesPage from "./pages/FavoritesPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage, { ProfileOverview } from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";
import PerformancePage from "./pages/PerformancePage";
import UsersPage from "./pages/UsersPage";
import TasksPage from "./pages/TasksPage";
import PatternsPage from "./pages/PatternsPage";
import FormBuilderPage from "./pages/FormBuilderPage";
import UserDetailsPage from "./pages/UserDetailsPage";

function App() {
  return (
    <Routes>
      {/* Все страницы вложены в MainLayout: Header и Footer общие, страница подставляется в <Outlet /> */}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="movie/:id" element={<MovieDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="performance" element={<PerformancePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="patterns" element={<PatternsPage />} />
        <Route path="form-builder" element={<FormBuilderPage />} />
        <Route path="users/:id" element={<UserDetailsPage />} />

        {/* Защищённые маршруты: гость будет перенаправлен на /login */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />}>
            <Route index element={<ProfileOverview />} />
            <Route path="favorites" element={<FavoritesPage />} />
          </Route>
        </Route>

        {/* Маршрут * должен быть последним */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
export default App;

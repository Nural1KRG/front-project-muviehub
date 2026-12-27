import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login, verifyCredentials, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Куда вернуть пользователя после входа: страница, на которую его не пустил ProtectedRoute, иначе каталог
  const redirectTo = location.state?.from ?? "/movies";

  useEffect(() => {
    document.title = "MovieHub — Login";
  }, []);

  // Сначала проверяем аккаунт; login() и переход — только при совпадении email и пароля
  const handleLogin = async (email, password) => {
    const profile = await verifyCredentials(email, password);
    if (!profile) {
      return "Неверный email или пароль";
    }
    login(profile);
    navigate(redirectTo, { replace: true });
    return null;
  };

  return (
    <Container maxWidth="480px">
      <section>
        <SectionHeader title="Вход" subtitle="Войдите в свой аккаунт MovieHub" align="center" />
        {isAuthenticated ? (
          <div className="empty-page">
            <p>Вы вошли как {user.name}.</p>
            <Link to="/movies" className="btn btn-primary">В каталог</Link>
          </div>
        ) : (
          <>
            {location.state?.from && <p className="form-note">Для доступа к странице {location.state.from} нужно войти.</p>}
            <LoginForm onSubmit={handleLogin} />
            <p className="form-note">Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
          </>
        )}
      </section>
    </Container>
  );
}
export default LoginPage;

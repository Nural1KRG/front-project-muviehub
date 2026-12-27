import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import RegisterForm from "../components/auth/RegisterForm";
import usePageTitle from "../hooks/usePageTitle";

function RegisterPage() {
  usePageTitle("MovieHub — Register");

  return (
    <Container maxWidth="640px">
      <section>
        <SectionHeader title="Регистрация" subtitle="Аккаунт сохраняется только в вашем браузере" align="center" />
        <RegisterForm />
        <p className="form-note">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </section>
    </Container>
  );
}
export default RegisterPage;

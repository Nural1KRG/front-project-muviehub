import { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import RegisterForm from "../components/RegisterForm";

function RegisterPage() {
  useEffect(() => {
    document.title = "MovieHub — Register";
  }, []);

  return (
    <Container maxWidth="640px">
      <section>
        <SectionHeader title="Регистрация" subtitle="Учебная форма: данные никуда не отправляются" align="center" />
        <RegisterForm />
        <p className="form-note">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </section>
    </Container>
  );
}
export default RegisterPage;

import { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";

function NotFoundPage() {
  useEffect(() => {
    document.title = "MovieHub — Page not found";
  }, []);

  return (
    <Container maxWidth="700px">
      <div className="empty-page">
        <p className="big-code">404</p>
        <h1>Страница не найдена</h1>
        <p>Такой страницы нет в MovieHub. Возможно, ссылка устарела или в адресе опечатка.</p>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </div>
    </Container>
  );
}
export default NotFoundPage;

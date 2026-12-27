import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import EmptyState from "../components/common/EmptyState";
import usePageTitle from "../hooks/usePageTitle";

function NotFoundPage() {
  usePageTitle("MovieHub — Page not found");

  return (
    <Container maxWidth="700px">
      <EmptyState>
        <p className="big-code">404</p>
        <h1>Страница не найдена</h1>
        <p>Такой страницы нет в MovieHub. Возможно, ссылка устарела или в адресе опечатка.</p>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </EmptyState>
    </Container>
  );
}
export default NotFoundPage;

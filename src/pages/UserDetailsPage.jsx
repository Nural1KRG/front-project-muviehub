import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import useFetch from "../hooks/useFetch";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function UserDetailsPage() {
  const { id } = useParams();
  // Один и тот же хук useFetch для обоих запросов
  const { data: user, loading, error, refetch } = useFetch(`${API_URL}/${id}`);
  const { data: posts, loading: postsLoading, error: postsError, refetch: refetchPosts } = useFetch(`${API_URL}/${id}/posts`);

  useEffect(() => {
    document.title = user ? `MovieHub — ${user.name}` : "MovieHub — User";
  }, [user]);

  return (
    <Container maxWidth="900px">
      <section>
        <Link to="/users" className="btn btn-outline">← Назад</Link>

        {loading ? (
          <p className="status"><span className="spinner" aria-hidden="true" />Загрузка...</p>
        ) : error ? (
          <div className="empty-page">
            <p>{error}</p>
            <Button text="Повторить запрос" variant="primary" onClick={refetch} />
          </div>
        ) : (
          <div className="user-details">
            <h1>{user.name}</h1>
            <p>@{user.username}</p>
            <p>Email: {user.email}</p>
            <p>Телефон: {user.phone}</p>
            <p>Сайт: {user.website}</p>
            <p>Компания: {user.company.name}</p>
            <p>Адрес: {user.address.city}, {user.address.street}</p>
          </div>
        )}

        <SectionHeader title="Посты пользователя" subtitle="" align="left" />
        {postsLoading ? (
          <p className="status"><span className="spinner" aria-hidden="true" />Загрузка...</p>
        ) : postsError ? (
          <div className="empty-page">
            <p>{postsError}</p>
            <Button text="Повторить запрос" variant="primary" onClick={refetchPosts} />
          </div>
        ) : (
          <ul className="posts">
            {posts.map((post) => (
              <li key={post.id} className="post">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
export default UserDetailsPage;

import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <article className="user-card">
      <h3>{user.name}</h3>
      <p>@{user.username}</p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p><strong>{user.company.name}</strong></p>
      <Link to={`/users/${user.id}`} className="btn btn-outline">Подробнее</Link>
    </article>
  );
}
export default UserCard;

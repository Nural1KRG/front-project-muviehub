
function UserProfile({ user }) {
  return (
    <div className="profile" title={user.email}>
      <img src={user.avatarUrl} alt={user.name} />
      <div>
        <strong>{user.name}</strong>
        <small>{user.role}</small>
      </div>
    </div>
  );
}
export default UserProfile;

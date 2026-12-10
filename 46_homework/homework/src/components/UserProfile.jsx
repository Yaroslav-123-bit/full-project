function UserProfile({ user }) {
  return (
    <div className="user-profile">
      <div className="user-avatar">{user.name.charAt(0)}</div>

      <div className="user-info">
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    </div>
  );
}

export default UserProfile;

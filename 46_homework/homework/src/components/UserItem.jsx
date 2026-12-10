import UserProfile from "./UserProfile";

function UserItem({ user, onRemove }) {
  return (
    <article className="user-item">
      <UserProfile user={user} />

      <button className="delete-button" onClick={() => onRemove(user.id)}>
        Видалити
      </button>
    </article>
  );
}

export default UserItem;

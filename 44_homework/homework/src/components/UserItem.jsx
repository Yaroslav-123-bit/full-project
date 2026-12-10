import UserProfile from "./UserProfile";

function UserItem({ user }) {
  return (
    <article className="user-item">
      <UserProfile user={user} />
    </article>
  );
}

export default UserItem;

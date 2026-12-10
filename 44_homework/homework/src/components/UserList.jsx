import { useAppContext } from "../context/useAppContext";
import UserItem from "./UserItem";

function UserList() {
  const { users } = useAppContext();

  return (
    <section className="user-list">
      <h2>Список користувачів</h2>

      <p className="user-count">Загальна кількість: {users.length}</p>

      <div className="users">
        {users.map((user) => (
          <UserItem key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}

export default UserList;

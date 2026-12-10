import { useSelector } from "react-redux";
import { selectUsers, removeUser } from "../redux/slices/usersSlice";
import { useDispatch } from "react-redux";
import UserItem from "./UserItem";

function UserList() {
  const users = useSelector(selectUsers);
  const dispatch = useDispatch();

  const handleRemove = (userId) => {
    dispatch(removeUser(userId));
  };

  return (
    <section className="user-list">
      <h2>Список користувачів</h2>

      <p className="user-count">Загальна кількість: {users.length}</p>

      <div className="users">
        {users.map((user) => (
          <UserItem key={user.id} user={user} onRemove={handleRemove} />
        ))}
      </div>
    </section>
  );
}

export default UserList;

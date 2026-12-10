import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  selectUsers,
  selectUsersStatus,
  selectUsersError,
  removeUser,
} from "../redux/slices/usersSlice";

import { fetchUsers } from "../redux/asyncActions/fetchUsers";
import UserItem from "./UserItem";

function UserList() {
  const dispatch = useDispatch();

  const users = useSelector(selectUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers());
    }
  }, [dispatch, status]);

  const handleRemove = (userId) => {
    dispatch(removeUser(userId));
  };

  if (status === "loading") {
    return (
      <section className="user-list">
        <h2>Список користувачів</h2>
        <p>Завантаження користувачів...</p>
      </section>
    );
  }

  if (status === "failed") {
    return (
      <section className="user-list">
        <h2>Список користувачів</h2>
        <p className="error-message">Помилка: {error}</p>

        <button onClick={() => dispatch(fetchUsers())}>
          Спробувати ще раз
        </button>
      </section>
    );
  }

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

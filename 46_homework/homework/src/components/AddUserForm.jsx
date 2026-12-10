import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/slices/usersSlice";

function AddUserForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    dispatch(
      addUser({
        name: name.trim(),
        email: email.trim(),
      })
    );

    setName("");
    setEmail("");
  };

  return (
    <form className="add-user-form" onSubmit={handleSubmit}>
      <h2>Додати користувача</h2>

      <input
        type="text"
        placeholder="Ім'я користувача"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Електронна пошта"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <button type="submit">Додати</button>
    </form>
  );
}

export default AddUserForm;

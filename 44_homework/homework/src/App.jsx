import { useState } from "react";
import { useAppContext } from "./context/useAppContext";
import UserList from "./components/UserList";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

function AddUserForm() {
  const { addUser } = useAppContext();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    addUser(name.trim(), email.trim());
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
      />

      <input
        type="email"
        placeholder="Електронна пошта"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <button type="submit">Додати</button>
    </form>
  );
}

function App() {
  const { theme } = useAppContext();

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <h1>React Context API</h1>
        <p>Багаторівнева архітектура компонентів</p>
        <ThemeToggle />
      </header>

      <main className="app-content">
        <AddUserForm />
        <UserList />
      </main>

      <footer className="app-footer">
        <p>Домашня робота №44.1</p>
        <p>React • Context API • useContext</p>
      </footer>
    </div>
  );
}

export default App;

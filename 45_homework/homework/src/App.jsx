import { useSelector } from "react-redux";
import { selectTheme } from "./redux/slices/themeSlice";

import AddUserForm from "./components/AddUserForm";
import UserList from "./components/UserList";
import ThemeToggle from "./components/ThemeToggle";

import "./App.css";

function App() {
  const theme = useSelector(selectTheme);

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <h1>Redux Toolkit</h1>
        <p>Централізоване керування станом React</p>

        <ThemeToggle />
      </header>

      <main className="app-content">
        <AddUserForm />
        <UserList />
      </main>

      <footer className="app-footer">
        <p>Домашня робота №45.1</p>
        <p>React • Redux Toolkit • React Redux</p>
      </footer>
    </div>
  );
}

export default App;

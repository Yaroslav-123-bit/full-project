import { useState } from "react";
import { AppContext } from "./AppContext.js";

export function AppProvider({ children }) {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Іван Петренко",
      email: "ivan@example.com",
    },
    {
      id: 2,
      name: "Марія Коваль",
      email: "maria@example.com",
    },
    {
      id: 3,
      name: "Олександр Шевченко",
      email: "alex@example.com",
    },
  ]);

  const [theme, setTheme] = useState("light");

  const addUser = (name, email) => {
    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  const contextValue = {
    users,
    theme,
    addUser,
    toggleTheme,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
}

import { createContext } from "react";

export const AppContext = createContext({
  users: [],
  theme: "light",
  addUser: () => {},
  toggleTheme: () => {},
});

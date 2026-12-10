import { useAppContext } from "../context/useAppContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useAppContext();

  return (
    <button className="theme-button" onClick={toggleTheme}>
      Перемкнути тему: {theme === "light" ? "Світла" : "Темна"}
    </button>
  );
}

export default ThemeToggle;

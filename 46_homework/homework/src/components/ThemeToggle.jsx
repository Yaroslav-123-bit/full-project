import { useDispatch, useSelector } from "react-redux";
import { toggleTheme, selectTheme } from "../redux/slices/themeSlice";

function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  return (
    <button className="theme-button" onClick={() => dispatch(toggleTheme())}>
      Перемкнути тему: {theme === "light" ? "Світла" : "Темна"}
    </button>
  );
}

export default ThemeToggle;

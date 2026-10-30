import "../css/styles.css";
import _ from "lodash";
import image from "../assets/images/webpack.svg";

const button = document.querySelector("#demo-button");
const result = document.querySelector("#result");

button.addEventListener("click", () => {
  result.textContent = _.upperFirst("webpack успішно обробив модулі");
  console.log("Зображення підключено:", image);
});

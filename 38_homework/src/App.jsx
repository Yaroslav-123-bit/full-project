import { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
    setMessage("");
  };

  const handleClick = () => {
    if (name.trim() === "") {
      setMessage("Будь ласка, введіть своє ім’я!");
      return;
    }

    setMessage(`Привіт, ${name}! Раді бачити тебе в React!`);
  };

  return (
    <main className="app">
      <h1>React Components Demo</h1>
      <p>Демонстрація власних компонентів Button та Input</p>

      <div className="form">
        <Input
          type="text"
          placeholder="Введіть своє ім’я"
          onChange={handleChange}
        />

        <Button text="Привітатися" type="button" onClick={handleClick} />
      </div>

      {message && <p className="message">{message}</p>}
    </main>
  );
}

export default App;

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../features/auth/authSlice";

function AuthForm() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Заповніть email і пароль.");
      return;
    }

    if (isRegister && !name.trim()) {
      setError("Введіть ім'я.");
      return;
    }

    if (password.length < 6) {
      setError("Пароль повинен містити щонайменше 6 символів.");
      return;
    }

    dispatch(
      login({
        name: isRegister ? name.trim() : email.split("@")[0],
        email: email.trim(),
      })
    );

    setPassword("");
    setName("");
    setEmail("");
  };

  if (isAuthenticated) {
    return (
      <section className="auth-panel">
        <h2>Особистий кабінет</h2>
        <p>Вітаємо, {user?.name}!</p>
        <p>Email: {user?.email}</p>

        <button className="logout-button" onClick={() => dispatch(logout())}>
          Вийти
        </button>
      </section>
    );
  }

  return (
    <section className="auth-panel" id="account">
      <h2>{isRegister ? "Реєстрація" : "Вхід"}</h2>

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <input
            type="text"
            placeholder="Ваше ім'я"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль (мінімум 6 символів)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit">
          {isRegister ? "Зареєструватися" : "Увійти"}
        </button>
      </form>

      <button
        className="auth-switch"
        onClick={() => {
          setIsRegister(!isRegister);
          setError("");
        }}
      >
        {isRegister
          ? "Вже маєте акаунт? Увійти"
          : "Немає акаунта? Зареєструватися"}
      </button>
    </section>
  );
}

export default AuthForm;

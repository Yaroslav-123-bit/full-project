import { useEffect, useState } from "react";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users/1",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Не вдалося завантажити користувача");
        }

        const data = await response.json();

        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p role="status">Завантаження...</p>;
  }

  if (error) {
    return <p role="alert">Помилка: {error}</p>;
  }

  return (
    <section>
      <h2>Профіль користувача</h2>
      <p>Ім'я: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Телефон: {user.phone}</p>
      <p>Вебсайт: {user.website}</p>
    </section>
  );
}

export default UserProfile;

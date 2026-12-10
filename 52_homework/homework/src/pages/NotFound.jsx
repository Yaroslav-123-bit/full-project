import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Сторінку не знайдено</h2>
      <p>Можливо, адреса неправильна або сторінка більше не існує.</p>

      <Link to="/">Повернутися до Smart Shop</Link>
    </main>
  );
}

export default NotFound;

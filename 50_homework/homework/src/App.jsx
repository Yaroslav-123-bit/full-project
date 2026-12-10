import { useCallback, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import products from "./data/products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Усі");
  const [sortOrder, setSortOrder] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [counter, setCounter] = useState(0);

  // useMemo кешує результат фільтрації та сортування.
  // Перерахунок відбувається лише при зміні залежностей.
  const filteredProducts = useMemo(() => {
    console.log("Виконується фільтрація товарів");

    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "Усі" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "ascending") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "descending") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, sortOrder]);

  // useCallback зберігає посилання на функцію
  // між рендерами, доки її залежності не змінюються.
  const toggleFavorite = useCallback((productId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(productId)
        ? previousFavorites.filter((id) => id !== productId)
        : [...previousFavorites, productId]
    );
  }, []);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Product Performance Lab</h1>
        <p>Демонстрація оптимізації React через мемоізацію</p>
      </header>

      <section className="controls">
        <input
          type="text"
          placeholder="Пошук товарів..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Усі">Усі категорії</option>
          <option value="Ноутбуки">Ноутбуки</option>
          <option value="Монітори">Монітори</option>
          <option value="Периферія">Периферія</option>
        </select>

        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Без сортування</option>
          <option value="ascending">Від дешевих до дорогих</option>
          <option value="descending">Від дорогих до дешевих</option>
        </select>
      </section>

      <section className="statistics">
        <div>
          <strong>{filteredProducts.length}</strong>
          <span>Знайдено товарів</span>
        </div>

        <div>
          <strong>{favorites.length}</strong>
          <span>В обраному</span>
        </div>

        <div>
          <strong>{counter}</strong>
          <span>Лічильник рендерів</span>
        </div>
      </section>

      <button
        className="counter-button"
        onClick={() => setCounter((value) => value + 1)}
      >
        Змінити лічильник
      </button>

      <ProductList
        products={filteredProducts}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default App;

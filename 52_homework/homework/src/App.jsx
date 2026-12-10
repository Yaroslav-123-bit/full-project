import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import OrderHistory from "./components/OrderHistory";
import { fetchProducts } from "./features/products/productsSlice";
import ProductList from "./components/ProductList";
import ProductFilters from "./components/ProductFilters";
import Cart from "./components/Cart";
import AuthForm from "./components/AuthForm";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";

import "./App.css";

function HomePage() {
  const dispatch = useDispatch();

  const { items, status, error } = useSelector((state) => state.products);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  // Отримуємо унікальні категорії.
  const categories = useMemo(() => {
    return [...new Set(items.map((product) => product.category))];
  }, [items]);

  // Пошук, фільтрація та сортування.
  const filteredProducts = useMemo(() => {
    let result = [...items];

    const query = searchTerm.trim().toLowerCase();

    if (query) {
      result = result.filter((product) =>
        `${product.title} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return result;
  }, [items, searchTerm, selectedCategory, sortBy]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Smart Shop</h1>
        <p>Інтернет-магазин на React та Redux Toolkit</p>
      </header>

      <nav className="main-navigation">
        <a href="#catalog">Каталог</a>
        <a href="#account">Особистий кабінет</a>
        <a href="#cart">Кошик</a>
        <a href="#orders">Мої замовлення</a>
      </nav>

      <AuthForm />

      <section className="catalog" id="catalog"></section>

      <section className="catalog">
        <h2>Каталог товарів</h2>

        {status === "loading" && (
          <p className="loading">Завантаження товарів...</p>
        )}

        {status === "failed" && (
          <div className="error">
            <p>Не вдалося завантажити товари.</p>
            <p>{error}</p>

            <button onClick={() => dispatch(fetchProducts())}>
              Спробувати ще раз
            </button>
          </div>
        )}

        {status === "succeeded" && (
          <>
            <ProductFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              categories={categories}
            />

            <p className="products-count">
              Знайдено товарів: {filteredProducts.length}
            </p>

            <ProductList products={filteredProducts} />
          </>
        )}
      </section>
      <Cart />
      <AuthForm />
      <OrderHistory />
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

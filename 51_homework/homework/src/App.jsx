import { useState } from "react";
import { ToastContainer } from "react-toastify";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import IdleTimerComponent from "./components/IdleTimerComponent";

import products from "./data/products";
import useShopNotifications from "./hooks/useShopNotifications";

import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { notifySuccess, notifyError, notifyWarning } = useShopNotifications();

  // Додавання товару до кошика з перевіркою залишку.
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    const quantityInCart = existingItem ? existingItem.quantity : 0;

    if (quantityInCart >= product.stock) {
      notifyError("Товару більше немає в наявності!");
      return;
    }

    setCartItems((previousItems) => {
      const itemExists = previousItems.some((item) => item.id === product.id);

      if (itemExists) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });

    notifySuccess(`${product.name} додано до кошика!`);

    if (product.stock <= 3) {
      notifyWarning("Зверніть увагу: товару залишилося мало!");
    }
  };

  // Видалення товару з кошика.
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );

    notifySuccess("Товар видалено з кошика.");
  };

  // Загальна кількість товарів у кошику.
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Реакція на бездіяльність користувача.
  const handleIdle = () => {
    notifyWarning("Ви неактивні вже 60 секунд. Продовжуйте покупки!");
  };

  // Реакція на повернення користувача.
  const handleActive = () => {
    notifySuccess("Раді знову вас бачити!");
  };

  return (
    <div className="app">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      <main className="main-content">
        <section className="hero">
          <h1>Ласкаво просимо до Smart Shop!</h1>
          <p>Знайдіть техніку для роботи, навчання та відпочинку.</p>
        </section>

        <section id="catalog">
          <div className="section-heading">
            <h2>Каталог товарів</h2>
            <span>{products.length} товарів</span>
          </div>

          <ProductList products={products} onAddToCart={addToCart} />
        </section>
      </main>

      {isCartOpen && (
        <Cart
          items={cartItems}
          onRemove={removeFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <IdleTimerComponent onIdle={handleIdle} onActive={handleActive} />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;

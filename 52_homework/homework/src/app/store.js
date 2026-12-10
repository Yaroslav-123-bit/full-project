import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    orders: ordersReducer,
  },
});

// Зберігаємо кошик після кожної зміни Redux state.

store.subscribe(() => {
  try {
    const state = store.getState();

    // Збереження кошика.
    localStorage.setItem("smart-shop-cart", JSON.stringify(state.cart.items));

    // Збереження історії замовлень.
    localStorage.setItem(
      "smart-shop-orders",
      JSON.stringify(state.orders.items)
    );

    // Збереження авторизації.
    if (state.auth.user) {
      localStorage.setItem("smart-shop-user", JSON.stringify(state.auth.user));
    } else {
      localStorage.removeItem("smart-shop-user");
    }
  } catch (error) {
    console.error("Не вдалося зберегти дані:", error);
  }
});

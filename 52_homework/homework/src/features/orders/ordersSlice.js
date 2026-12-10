import { createSlice, nanoid } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    const savedOrders = localStorage.getItem("smart-shop-orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadOrders(),
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    // Створення нового замовлення.
    addOrder: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },

      prepare({ items, total, customer }) {
        return {
          payload: {
            id: nanoid(),
            orderNumber: `SS-${Date.now()}`,
            date: new Date().toISOString(),
            items,
            total,
            customer,
            status: "Нове",
          },
        };
      },
    },

    // Зміна статусу замовлення.
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;

      const order = state.items.find((item) => item.id === id);

      if (order) {
        order.status = status;
      }
    },

    // Видалення історії замовлень.
    clearOrders: (state) => {
      state.items = [];
    },
  },
});

export const { addOrder, updateOrderStatus, clearOrders } = ordersSlice.actions;

export default ordersSlice.reducer;

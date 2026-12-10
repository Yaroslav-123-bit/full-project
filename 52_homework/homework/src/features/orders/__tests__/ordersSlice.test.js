
import { describe, it, expect } from "vitest";

import ordersReducer, {
  addOrder,
  updateOrderStatus,
  clearOrders,
} from "../ordersSlice";

describe("ordersSlice", () => {
  it("повинен мати початковий порожній стан", () => {
    const state = ordersReducer(undefined, { type: "unknown" });

    expect(state.items).toEqual([]);
  });

  it("повинен додавати нове замовлення", () => {
    const order = {
      items: [{ id: 1, title: "Phone", price: 500, quantity: 1 }],
      total: 500,
      customer: {
        name: "Test User",
        email: "test@example.com",
      },
    };

    const state = ordersReducer(undefined, addOrder(order));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].total).toBe(500);
    expect(state.items[0].customer.name).toBe("Test User");
    expect(state.items[0].status).toBe("Нове");
    expect(state.items[0].id).toBeTruthy();
    expect(state.items[0].orderNumber).toMatch(/^SS-/);
  });

  it("повинен змінювати статус замовлення", () => {
    const initialState = {
      items: [
        {
          id: "ORDER-1",
          status: "Нове",
        },
      ],
    };

    const state = ordersReducer(
      initialState,
      updateOrderStatus({
        id: "ORDER-1",
        status: "Виконано",
      })
    );

    expect(state.items[0].status).toBe("Виконано");
  });

  it("повинен очищати список замовлень", () => {
    const initialState = {
      items: [{ id: "ORDER-1", status: "Нове" }],
    };

    const state = ordersReducer(initialState, clearOrders());

    expect(state.items).toEqual([]);
  });
});
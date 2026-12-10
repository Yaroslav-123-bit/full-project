import { describe, it, expect } from "vitest";

import productsReducer, {
  fetchProducts,
  clearProductsError,
} from "../productsSlice";

describe("productsSlice", () => {
  it("повинен мати початковий стан", () => {
    const state = productsReducer(undefined, {
      type: "unknown",
    });

    expect(state.items).toEqual([]);
    expect(state.status).toBe("idle");
    expect(state.error).toBeNull();
  });

  it("повинен переходити у loading", () => {
    const state = productsReducer(
      undefined,
      fetchProducts.pending("request-1")
    );

    expect(state.status).toBe("loading");
    expect(state.error).toBeNull();
  });

  it("повинен зберігати завантажені товари", () => {
    const products = [
      { id: 1, title: "Phone", price: 500 },
      { id: 2, title: "Laptop", price: 1000 },
    ];

    const state = productsReducer(
      undefined,
      fetchProducts.fulfilled(products, "request-1")
    );

    expect(state.items).toEqual(products);
    expect(state.status).toBe("succeeded");
  });

  it("повинен обробляти помилку завантаження", () => {
    const state = productsReducer(
      undefined,
      fetchProducts.rejected(
        new Error("Network error"),
        "request-1",
        undefined,
        "Network error"
      )
    );

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Network error");
  });

  it("повинен очищати повідомлення про помилку", () => {
    const initialState = {
      items: [],
      status: "failed",
      error: "Помилка API",
    };

    const state = productsReducer(initialState, clearProductsError());

    expect(state.error).toBeNull();
  });
});

import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  selectCartCount,
  selectCartTotal,
} from "../cartSlice";

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
  thumbnail: "test.jpg",
};

describe("cartSlice", () => {
  it("повинен мати порожній кошик спочатку", () => {
    const state = cartReducer(undefined, { type: "unknown" });

    expect(state.items).toEqual([]);
  });

  it("повинен додавати товар до кошика", () => {
    const state = cartReducer(undefined, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].title).toBe("Test Product");
    expect(state.items[0].quantity).toBe(1);
  });

  it("повинен збільшувати кількість однакового товару", () => {
    let state = cartReducer(undefined, addToCart(product));

    state = cartReducer(state, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("повинен збільшувати кількість через increaseQuantity", () => {
    let state = cartReducer(undefined, addToCart(product));

    state = cartReducer(state, increaseQuantity(1));

    expect(state.items[0].quantity).toBe(2);
  });

  it("повинен зменшувати кількість товару", () => {
    let state = cartReducer(undefined, addToCart(product));
    state = cartReducer(state, increaseQuantity(1));
    state = cartReducer(state, decreaseQuantity(1));

    expect(state.items[0].quantity).toBe(1);
  });

  it("повинен видаляти товар при зменшенні кількості до нуля", () => {
    let state = cartReducer(undefined, addToCart(product));

    state = cartReducer(state, decreaseQuantity(1));

    expect(state.items).toHaveLength(0);
  });

  it("повинен видаляти товар із кошика", () => {
    let state = cartReducer(undefined, addToCart(product));

    state = cartReducer(state, removeFromCart(1));

    expect(state.items).toHaveLength(0);
  });

  it("повинен очищати весь кошик", () => {
    let state = cartReducer(undefined, addToCart(product));

    state = cartReducer(state, clearCart());

    expect(state.items).toHaveLength(0);
  });

  it("повинен правильно рахувати кількість товарів", () => {
    let cart = cartReducer(undefined, addToCart(product));
    cart = cartReducer(cart, increaseQuantity(1));

    const count = selectCartCount({ cart });

    expect(count).toBe(2);
  });

  it("повинен правильно рахувати загальну суму", () => {
    let cart = cartReducer(undefined, addToCart(product));
    cart = cartReducer(cart, increaseQuantity(1));

    const total = selectCartTotal({ cart });

    expect(total).toBe(200);
  });
});

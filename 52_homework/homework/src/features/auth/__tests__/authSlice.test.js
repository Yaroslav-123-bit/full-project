import { describe, it, expect } from "vitest";

import authReducer, { login, logout } from "../authSlice";

describe("authSlice", () => {
  it("повинен мати початковий стан без авторизації", () => {
    const state = authReducer(undefined, { type: "unknown" });

    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  it("повинен авторизувати користувача", () => {
    const user = {
      name: "Test User",
      email: "test@example.com",
    };

    const state = authReducer(undefined, login(user));

    expect(state.user).toEqual(user);
    expect(state.isAuthenticated).toBe(true);
  });

  it("повинен зберігати дані користувача після входу", () => {
    const user = {
      name: "Test User",
      email: "test@example.com",
    };

    const loggedInState = authReducer(undefined, login(user));

    expect(loggedInState.user.name).toBe("Test User");
    expect(loggedInState.user.email).toBe("test@example.com");
  });

  it("повинен виходити з облікового запису", () => {
    const initialState = {
      user: {
        name: "Test User",
        email: "test@example.com",
      },
      isAuthenticated: true,
    };

    const state = authReducer(initialState, logout());

    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });
});

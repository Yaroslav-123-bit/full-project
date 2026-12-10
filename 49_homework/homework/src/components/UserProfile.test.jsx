import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import UserProfile from "./UserProfile";

describe("UserProfile", () => {
  beforeEach(() => {
    vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("відображає індикатор завантаження", () => {
    fetch.mockImplementation(() => new Promise(() => {}));

    render(<UserProfile />);

    expect(screen.getByRole("status")).toHaveTextContent("Завантаження...");
  });

  it("відображає дані користувача після успішного запиту", async () => {
    const mockUser = {
      id: 1,
      name: "Leanne Graham",
      email: "leanne@example.com",
      phone: "1-770-736-8031 x56442",
      website: "hildegard.org",
    };

    fetch.mockResolvedValue({
      ok: true,
      json: async () => mockUser,
    });

    render(<UserProfile />);

    expect(await screen.findByText("Ім'я: Leanne Graham")).toBeInTheDocument();

    expect(screen.getByText("Email: leanne@example.com")).toBeInTheDocument();

    expect(screen.getByText(/1-770-736-8031/)).toBeInTheDocument();

    expect(screen.getByText("Вебсайт: hildegard.org")).toBeInTheDocument();
  });

  it("відображає повідомлення про помилку", async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({}),
    });

    render(<UserProfile />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Не вдалося завантажити користувача"
    );
  });
});

import {
  generateHash,
  generatePasswordHash,
  verifyPassword,
} from "../src/crypto.js";

import { randomBytes } from "node:crypto";

describe("generateHash()", () => {
  test("повинен створювати правильний SHA-256 хеш", () => {
    const result = generateHash("Hello, World!");

    expect(result).toBe(
      "dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f"
    );
  });

  test("повинен повертати 64 символи HEX", () => {
    const result = generateHash("test");

    expect(result).toMatch(/^[a-f0-9]{64}$/);
  });

  test("повинен відхиляти не рядкові значення", () => {
    expect(() => generateHash(123)).toThrow(TypeError);
    expect(() => generateHash(null)).toThrow(TypeError);
  });

  test("однаковий текст повинен давати однаковий хеш", () => {
    expect(generateHash("test")).toBe(generateHash("test"));
  });
});

describe("generatePasswordHash()", () => {
  const password = "superSecret123";
  const salt = randomBytes(16).toString("hex");

  test("повинен генерувати PBKDF2 хеш", () => {
    const result = generatePasswordHash(password, salt);

    expect(result).toMatch(/^[a-f0-9]{128}$/);
  });

  test("однакові параметри повинні давати однаковий хеш", () => {
    const firstHash = generatePasswordHash(password, salt);
    const secondHash = generatePasswordHash(password, salt);

    expect(firstHash).toBe(secondHash);
  });

  test("різні солі повинні давати різні хеші", () => {
    const firstHash = generatePasswordHash(password, "salt1");
    const secondHash = generatePasswordHash(password, "salt2");

    expect(firstHash).not.toBe(secondHash);
  });

  test("повинен підтримувати власні параметри", () => {
    const result = generatePasswordHash(password, salt, 5000, 32, "sha256");

    expect(result).toMatch(/^[a-f0-9]{64}$/);
  });

  test("повинен відхиляти некоректні параметри", () => {
    expect(() => generatePasswordHash("", salt)).toThrow();
    expect(() => generatePasswordHash(password, "")).toThrow();
    expect(() => generatePasswordHash(password, salt, 0)).toThrow();
    expect(() => generatePasswordHash(password, salt, 1000, 0)).toThrow();
  });
});

describe("verifyPassword()", () => {
  const password = "superSecret123";
  const salt = randomBytes(16).toString("hex");
  const storedHash = generatePasswordHash(password, salt);

  test("повинен підтверджувати правильний пароль", () => {
    expect(verifyPassword(password, storedHash, salt)).toBe(true);
  });

  test("повинен відхиляти неправильний пароль", () => {
    expect(verifyPassword("wrongPassword", storedHash, salt)).toBe(false);
  });

  test("повинен відхиляти неправильну сіль", () => {
    expect(verifyPassword(password, storedHash, "wrongSalt")).toBe(false);
  });

  test("повинен відхиляти пошкоджений хеш", () => {
    expect(verifyPassword(password, "invalid-hash", salt)).toBe(false);
  });

  test("повинен відхиляти порожній пароль", () => {
    expect(verifyPassword("", storedHash, salt)).toBe(false);
  });

  test("повинен повертати false для хешу іншої довжини", () => {
    expect(verifyPassword(password, "abcd", salt)).toBe(false);
  });
});

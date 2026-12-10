
import { randomBytes } from "node:crypto";

import {
  generateHash,
  generatePasswordHash,
  verifyPassword,
} from "./src/crypto.js";

console.log("#58. JavaScript homework example file");

// #1. SHA-256
console.log("\n--- Task 1: SHA-256 ---");

const text = "Hello, World!";
const hash = generateHash(text);

console.log("Input:", text);
console.log("SHA-256:", hash);

// #2. PBKDF2
console.log("\n--- Task 2: PBKDF2 ---");

const password = "superSecret123";
const salt = randomBytes(16).toString("hex");

const passwordHash = generatePasswordHash(password, salt);

console.log("Password:", password);
console.log("Salt:", salt);
console.log("Password hash:", passwordHash);

// #3. Password verification
console.log("\n--- Task 3: Verify Password ---");

const correctPassword = verifyPassword("superSecret123", passwordHash, salt);

const incorrectPassword = verifyPassword("wrongPassword", passwordHash, salt);

console.log(
  "Correct password:",
  correctPassword ? "Пароль вірний." : "Пароль невірний."
);

console.log(
  "Incorrect password:",
  incorrectPassword ? "Пароль вірний." : "Пароль невірний."
);

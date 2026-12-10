import { createHash, pbkdf2Sync, timingSafeEqual } from "node:crypto";

/**
 * #1. generateHash()
 *
 * Створює SHA-256 хеш переданого рядка.
 *
 * @param {string} input - Рядок для хешування.
 * @returns {string} Хеш у шістнадцятковому форматі.
 * @throws {TypeError} Якщо input не є рядком.
 */
function generateHash(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  return createHash("sha256").update(input, "utf8").digest("hex");
}

/**
 * #2. generatePasswordHash()
 *
 * Створює хеш пароля за алгоритмом PBKDF2.
 *
 * @param {string} password - Пароль користувача.
 * @param {string} salt - Сіль для хешування.
 * @param {number} iterations - Кількість ітерацій.
 * @param {number} keylen - Довжина ключа у байтах.
 * @param {string} digest - Алгоритм хешування.
 * @returns {string} Хеш пароля у HEX-форматі.
 */
function generatePasswordHash(
  password,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = "sha512"
) {
  if (typeof password !== "string" || password.length === 0) {
    throw new TypeError("Password must be a non-empty string");
  }

  if (typeof salt !== "string" || salt.length === 0) {
    throw new TypeError("Salt must be a non-empty string");
  }

  if (!Number.isSafeInteger(iterations) || iterations < 1) {
    throw new RangeError("Iterations must be a positive integer");
  }

  if (!Number.isSafeInteger(keylen) || keylen < 1) {
    throw new RangeError("Key length must be a positive integer");
  }

  if (typeof digest !== "string" || digest.length === 0) {
    throw new TypeError("Digest must be a non-empty string");
  }

  return pbkdf2Sync(password, salt, iterations, keylen, digest).toString("hex");
}

/**
 * #3. verifyPassword()
 *
 * Перевіряє пароль шляхом повторного створення PBKDF2-хешу
 * та безпечного порівняння збереженого хешу.
 *
 * @param {string} inputPassword - Пароль для перевірки.
 * @param {string} storedHash - Збережений HEX-хеш.
 * @param {string} salt - Сіль, використана під час хешування.
 * @param {number} iterations - Кількість ітерацій.
 * @param {number} keylen - Довжина ключа у байтах.
 * @param {string} digest - Алгоритм хешування.
 * @returns {boolean} true, якщо пароль правильний, інакше false.
 */
function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = "sha512"
) {
  if (
    typeof inputPassword !== "string" ||
    typeof storedHash !== "string" ||
    !/^[0-9a-f]+$/i.test(storedHash) ||
    storedHash.length === 0 ||
    storedHash.length % 2 !== 0
  ) {
    return false;
  }

  try {
    const calculatedHash = generatePasswordHash(
      inputPassword,
      salt,
      iterations,
      keylen,
      digest
    );

    const storedBuffer = Buffer.from(storedHash, "hex");
    const calculatedBuffer = Buffer.from(calculatedHash, "hex");

    if (storedBuffer.length !== calculatedBuffer.length) {
      return false;
    }

    return timingSafeEqual(storedBuffer, calculatedBuffer);
  } catch {
    return false;
  }
}

export { generateHash, generatePasswordHash, verifyPassword };

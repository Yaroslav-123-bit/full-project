import {
  isDebugMode,
  encodeToBase64,
  encodeToHex,
  decodeFromBase64,
  decodeFromHex,
  safeDecodeFromBase64,
  safeDecodeFromHex,
} from "./main.js";

console.log("\n========== #1 DEBUG MODE ==========");
console.log("Result:", isDebugMode());

console.log("\n========== #2 BASE64 ==========");

const base64Encoded = encodeToBase64("john@email.com", "123", "extraData");

console.log("Encoded:", base64Encoded);
console.log("Decoded:", decodeFromBase64(base64Encoded));

console.log("\n========== #2 HEX ==========");

const hexEncoded = encodeToHex("john@email.com", "123", "extraData");

console.log("Encoded:", hexEncoded);
console.log("Decoded:", decodeFromHex(hexEncoded));

console.log("\n========== #3 SAFE DECODE ==========");

console.log(safeDecodeFromBase64(base64Encoded));
console.log(safeDecodeFromHex(hexEncoded));

console.log("\n========== INVALID DATA ==========");

try {
  safeDecodeFromBase64("Invalid@@@");
} catch (error) {
  console.log("Expected error:", error.message);
}

try {
  safeDecodeFromHex("XYZ123");
} catch (error) {
  console.log("Expected error:", error.message);
}

import { writeFileAsync, readFileAsync, deleteFileAsync } from "./main.js";

const filename = "example.txt";
const content = "Привіт, це тестовий файл!";

async function runTests() {
  console.log("\n========== #1 WRITE FILE ==========");
  await writeFileAsync(filename, content);

  console.log("\n========== #2 READ FILE ==========");
  const result = await readFileAsync(filename);

  console.log("Перевірка вмісту:", result === content ? "PASSED" : "FAILED");

  console.log("\n========== #3 DELETE FILE ==========");
  await deleteFileAsync(filename);

  console.log("\n========== #4 ERROR HANDLING ==========");

  try {
    await readFileAsync("missing-file.txt");
  } catch (error) {
    console.log("Очікувана помилка читання:", error.code);
  }

  try {
    await deleteFileAsync("missing-file.txt");
  } catch (error) {
    console.log("Очікувана помилка видалення:", error.code);
  }
}

runTests().catch((error) => {
  console.error("Помилка під час тестування:", error);
});

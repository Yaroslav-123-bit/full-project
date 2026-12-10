import { asyncOperationDemo } from "./main.js";

console.log("\n========== #1 EVENT LOOP TEST ==========");

const completedOperations = [];

asyncOperationDemo((operation) => {
  completedOperations.push(operation);

  console.log(`Завершено виконання: ${operation}`);

  if (completedOperations.length === 3) {
    console.log("\n========== TEST RESULTS ==========");

    console.log(
      "Усі операції виконані:",
      completedOperations.length === 3 ? "PASSED" : "FAILED"
    );

    console.log("Виконані операції:", completedOperations);
  }
});

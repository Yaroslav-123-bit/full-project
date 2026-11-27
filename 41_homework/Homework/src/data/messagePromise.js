export function createMessagePromise(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Не вдалося отримати повідомлення від сервера."));
        return;
      }

      resolve({
        title: "Повідомлення отримано!",
        content:
          "Вітаємо! Це повідомлення було отримано асинхронно за допомогою Promise та React use().",
        source: "Симульований сервер",
        loadedAt: new Date().toLocaleTimeString(),
      });
    }, 2000);
  });
}

// Стандартний режим: успішне отримання повідомлення.
export const messagePromise = createMessagePromise();

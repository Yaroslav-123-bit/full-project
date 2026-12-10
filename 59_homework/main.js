console.log("#59. JavaScript homework example file");
import { createReadStream } from "node:fs";
import { open, unlink } from "node:fs/promises";
import { createGzip, createGunzip } from "node:zlib";
import { basename, dirname, extname, join } from "node:path";
import { pipeline } from "node:stream/promises";
import { pathToFileURL } from "node:url";
/**
 * Створює унікальний вихідний файл.
 *
 * @param {string} desiredPath - Бажаний шлях до файлу.
 * @returns {Promise<{path: string, handle: import('node:fs/promises').FileHandle}>}
 */
async function createUniqueFile(desiredPath) {
  const directory = dirname(desiredPath);
  const extension = extname(desiredPath);
  const name = basename(desiredPath, extension);

  let counter = 0;

  while (true) {
    const suffix = counter === 0 ? "" : `(${counter})`;
    const filePath = join(directory, `${name}${suffix}${extension}`);

    try {
      const handle = await open(filePath, "wx");
      return { path: filePath, handle };
    } catch (error) {
      if (error.code !== "EEXIST") {
        throw error;
      }

      counter++;
    }
  }
}
/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "compressFile"
 *
 * Задача:
 * Розробити асинхронну функцію, що використовує алгоритм Gzip для компресії заданого файлу.
 * Функція має генерувати унікальне ім'я для компресованого файлу, якщо файл з таким іменем вже існує,
 * та забезпечувати високий рівень надійності та безпеки процесу компресії.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *    - `filePath`: Шлях до файлу, який потрібно компресувати.
 *
 * 2. Вихідні дані:
 *    - Функція повертає шлях до компресованого файлу як рядок.
 *
 * 3. Унікальність:
 *    - Перевірка наявності існуючих файлів з таким самим іменем і створення унікального імені файлу
 *      шляхом додавання номера до існуючого імені, якщо необхідно.
 *
 * 4. Обробка помилок:
 *    - Функція має ідентифікувати та коректно обробляти помилки читання, запису та доступу до файлів.
 *    - В разі помилок, функція має повертати відповідні повідомлення про помилку або коди помилок,
 *      що дозволяють користувачеві або іншим частинам програми адекватно реагувати на такі ситуації.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи асинхронні функції, стрімове API Node.js, та ESM
 *   для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб її можна було експортувати та використовувати в інших частинах програми
 *   або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи, виключень, які можуть бути сгенеровані,
 *   та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */

async function compressFile(filePath) {
  if (typeof filePath !== "string" || filePath.trim() === "") {
    throw new TypeError("File path must be a non-empty string");
  }

  let outputFile;
  let handle;

  try {
    const result = await createUniqueFile(`${filePath}.gz`);

    outputFile = result.path;
    handle = result.handle;

    const source = createReadStream(filePath);
    const gzip = createGzip();
    const destination = handle.createWriteStream();

    await pipeline(source, gzip, destination);

    return outputFile;
  } catch (error) {
    if (handle) {
      await handle.close().catch(() => {});
    }

    if (outputFile) {
      await unlink(outputFile).catch(() => {});
    }

    throw error;
  }
}
/*
 *
 * #2
 *
 * Технічне завдання для розробки функції "decompressFile"
 *
 * Задача:
 * Розробити асинхронну функцію, яка використовує алгоритм Gzip для розпакування заданого компресованого файлу у вказане місце збереження. Функція має генерувати унікальне ім'я для розпакованого файлу, якщо файл з таким іменем вже існує, та забезпечувати високий рівень надійності та безпеки процесу розпакування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `compressedFilePath`: Шлях до компресованого файлу, який потрібно розпакувати.
 *  - `destinationFilePath`: Шлях, де буде збережено розпакований файл.
 *
 * 2. Вихідні дані:
 *  - Функція повертає шлях до розпакованого файлу як рядок.
 *
 * 3. Унікальність:
 *  - Перевірка наявності існуючих файлів з таким самим іменем і створення унікального імені файлу шляхом додавання номера до існуючого імені, якщо необхідно.
 *
 * 4. Обробка помилок:
 *  - Функція має ідентифікувати та коректно обробляти помилки читання, запису та доступу до файлів.
 *  - В разі помилок, функція має повертати відповідні повідомлення про помилку або коди помилок,
 *    що дозволяють користувачеві або іншим частинам програми адекватно реагувати на такі ситуації.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи асинхронні функції, стрімове API Node.js, та ESM для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб її можна було експортувати та використовувати в інших частинах програми або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи, виключень, які можуть бути сгенеровані, та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */
async function decompressFile(compressedFilePath, destinationFilePath) {
  if (
    typeof compressedFilePath !== "string" ||
    compressedFilePath.trim() === "" ||
    typeof destinationFilePath !== "string" ||
    destinationFilePath.trim() === ""
  ) {
    throw new TypeError("File paths must be non-empty strings");
  }

  let outputFile;
  let handle;

  try {
    const result = await createUniqueFile(destinationFilePath);

    outputFile = result.path;
    handle = result.handle;

    const source = createReadStream(compressedFilePath);
    const gunzip = createGunzip();
    const destination = handle.createWriteStream();

    await pipeline(source, gunzip, destination);

    return outputFile;
  } catch (error) {
    if (handle) {
      await handle.close().catch(() => {});
    }

    if (outputFile) {
      await unlink(outputFile).catch(() => {});
    }

    throw error;
  }
}
/* ------------------------------------*/
async function performCompressionAndDecompression() {
  try {
    const compressedResult = await compressFile("./files/source.txt");
    console.log(compressedResult);

    const decompressedResult = await decompressFile(
      compressedResult,
      "./files/source_decompressed.txt"
    );

    console.log(decompressedResult);
  } catch (error) {
    console.error("Error during compression or decompression:", error);
  }
}

export { compressFile, decompressFile };

// Запуск демонстрації тільки при запуску main.js
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  performCompressionAndDecompression();
}

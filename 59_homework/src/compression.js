import { createReadStream } from "node:fs";
import { open, unlink } from "node:fs/promises";
import { createGzip, createGunzip } from "node:zlib";
import { basename, dirname, extname, join } from "node:path";
import { pipeline } from "node:stream/promises";

/**
 * Створює унікальний вихідний файл, не перезаписуючи наявні файли.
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

/**
 * Стискає файл за допомогою алгоритму Gzip.
 *
 * @param {string} filePath - Шлях до початкового файлу.
 * @returns {Promise<string>} Шлях до створеного Gzip-файлу.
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

/**
 * Розпаковує Gzip-файл у вказане місце.
 *
 * @param {string} compressedFilePath - Шлях до Gzip-файлу.
 * @param {string} destinationFilePath - Бажаний шлях до розпакованого файлу.
 * @returns {Promise<string>} Шлях до створеного файлу.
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

export { compressFile, decompressFile };

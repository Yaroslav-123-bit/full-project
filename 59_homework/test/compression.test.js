import {
  jest,
  describe,
  test,
  expect,
  beforeEach,
  afterEach,
} from "@jest/globals";
import { mkdtemp, writeFile, readFile, rm, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compressFile, decompressFile } from "../main.js";

describe("Gzip compression and decompression", () => {
  let testDirectory;
  let sourceFile;

  beforeEach(async () => {
    testDirectory = await mkdtemp(join(tmpdir(), "gzip-test-"));
    sourceFile = join(testDirectory, "source.txt");

    await writeFile(sourceFile, "Тестування Gzip у Node.js");
  });

  afterEach(async () => {
    await rm(testDirectory, { recursive: true, force: true });
  });

  test("compressFile should create a Gzip file", async () => {
    const result = await compressFile(sourceFile);

    expect(result).toBe(`${sourceFile}.gz`);

    await expect(access(result)).resolves.toBeUndefined();
  });

  test("compressFile should create a unique filename", async () => {
    const first = await compressFile(sourceFile);
    const second = await compressFile(sourceFile);

    expect(second).not.toBe(first);
    expect(second).toContain("(1).gz");
  });

  test("decompressFile should restore the original content", async () => {
    const compressed = await compressFile(sourceFile);
    const destination = join(testDirectory, "restored.txt");

    const result = await decompressFile(compressed, destination);

    const originalContent = await readFile(sourceFile, "utf8");
    const restoredContent = await readFile(result, "utf8");

    expect(restoredContent).toBe(originalContent);
  });

  test("decompressFile should create a unique filename", async () => {
    const compressed = await compressFile(sourceFile);
    const destination = join(testDirectory, "restored.txt");

    await writeFile(destination, "Existing file");

    const result = await decompressFile(compressed, destination);

    expect(result).not.toBe(destination);
    expect(result).toContain("restored(1).txt");
  });

  test("compressFile should reject an empty path", async () => {
    await expect(compressFile("")).rejects.toThrow(TypeError);
  });

  test("decompressFile should reject empty paths", async () => {
    await expect(decompressFile("", "output.txt")).rejects.toThrow(TypeError);
    await expect(decompressFile("input.gz", "")).rejects.toThrow(TypeError);
  });

  test("compressFile should reject a missing source file", async () => {
    const missingFile = join(testDirectory, "missing.txt");

    await expect(compressFile(missingFile)).rejects.toMatchObject({
      code: "ENOENT",
    });
  });

  test("decompressFile should reject a missing Gzip file", async () => {
    const missingFile = join(testDirectory, "missing.gz");
    const destination = join(testDirectory, "restored.txt");

    await expect(
      decompressFile(missingFile, destination)
    ).rejects.toMatchObject({
      code: "ENOENT",
    });
  });

  test("decompressFile should reject invalid Gzip data", async () => {
    const invalidGzip = join(testDirectory, "invalid.gz");
    const destination = join(testDirectory, "restored.txt");

    await writeFile(invalidGzip, "This is not a valid Gzip file");

    await expect(
      decompressFile(invalidGzip, destination)
    ).rejects.toBeDefined();

    await expect(access(destination)).rejects.toMatchObject({
      code: "ENOENT",
    });
  });
});

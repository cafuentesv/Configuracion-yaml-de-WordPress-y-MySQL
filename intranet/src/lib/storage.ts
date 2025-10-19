import { promises as fs } from "fs";
import path from "path";

export type JsonValue = string | number | boolean | null | JsonObject | JsonArray;
export interface JsonObject { [key: string]: JsonValue }
export type JsonArray = JsonValue[];

function getDataFilePath(fileName: string): string {
  return path.join(process.cwd(), "data", fileName);
}

export async function ensureDataFile(fileName: string, initial: JsonValue): Promise<string> {
  const filePath = getDataFilePath(fileName);
  try {
    await fs.access(filePath);
  } catch {
    const parentDir = path.dirname(filePath);
    await fs.mkdir(parentDir, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(initial, null, 2), "utf8");
  }
  return filePath;
}

export async function readJsonArray<T = unknown>(fileName: string): Promise<T[]> {
  const filePath = await ensureDataFile(fileName, []);
  const raw = await fs.readFile(filePath, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export async function writeJsonArray<T = unknown>(fileName: string, data: T[]): Promise<void> {
  const filePath = await ensureDataFile(fileName, []);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function generateId(prefix = "id"): string {
  const base = Math.random().toString(36).slice(2, 8);
  const time = Date.now().toString(36);
  return `${prefix}_${time}_${base}`;
}

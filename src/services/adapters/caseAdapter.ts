/*
 * Laravel returns snake_case JSON (age_groups) while our TypeScript contracts
 * use camelCase (ageGroups). These helpers convert at the API boundary so the
 * rest of the app never sees snake_case.
 */

const toCamel = (key: string) => key.replace(/_([a-z0-9])/g, (_, char: string) => char.toUpperCase());
const toSnake = (key: string) => key.replace(/[A-Z]/g, (char) => `_${char.toLowerCase()}`);

function convertKeys(value: unknown, convert: (key: string) => string): unknown {
  if (Array.isArray(value)) return value.map((item) => convertKeys(item, convert));
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [convert(key), convertKeys(item, convert)]),
    );
  }
  return value;
}

export const keysToCamel = <T>(value: unknown): T => convertKeys(value, toCamel) as T;
export const keysToSnake = (value: unknown): unknown => convertKeys(value, toSnake);

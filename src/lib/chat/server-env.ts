/**
 * Utilitas membaca environment variable di sisi server.
 *
 * - Di Cloudflare Workers (runtime Nitro): env di-inject ke `globalThis.__env__`
 *   pada setiap request oleh Nitro.
 * - Di Node.js / Vitest / dev server: env tersedia via `process.env`.
 *
 * Jangan gunakan `VITE_` prefix — variabel ini tidak boleh masuk ke client bundle.
 */

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

export function getServerEnv(key: string): string | undefined {
  if (typeof process !== "undefined") {
    const value = process.env?.[key]?.trim();
    if (value) return value;
  }
  if (typeof globalThis !== "undefined") {
    const value = globalThis.__env__?.[key]?.trim();
    if (value) return value;
  }
  return undefined;
}

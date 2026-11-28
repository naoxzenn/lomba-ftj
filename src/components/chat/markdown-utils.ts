/**
 * Utilitas untuk membersihkan dan menormalisasi Markdown dari model AI.
 */

/**
 * Menormalisasi string markdown dari AI:
 * - Menangani escaped markdown seperti `\*\*teks\*\*` menjadi `**teks**`.
 * - Menangani `\*teks\*` menjadi `*teks*`.
 * - Menangani `\_teks\_` menjadi `_teks_`.
 * - Menangani `\[teks\]\(url\)` menjadi `[teks](url)`.
 * - Menangani literal `\n` jika ada string escaped newline dari model json output.
 * - Tetap mempertahankan teks biasa, tanda baca wajar, dan karakter angka/spasi.
 */
export function normalizeMarkdown(text: string): string {
  if (!text) return "";

  let result = text;

  // Tangani literal "\\n" jika model menghasilkan string dengan escaped newline
  result = result.replace(/\\n/g, "\n");

  // Tangani escaped bold: \*\*text\*\* -> **text**
  result = result.replace(/\\\*\\\*(.*?)\\\*\\\*/g, "**$1**");

  // Tangani escaped double underscore: \_\_text\_\_ -> __text__
  result = result.replace(/\\_\\_(.*?)\\_\\_/g, "__$1__");

  // Tangani escaped italic: \*text\* -> *text*
  result = result.replace(/(^|[^\\])\\\*(?!\*)(.*?)\\\*/g, "$1*$2*");

  // Tangani escaped single underscore italic: \_text\_ -> _text_
  result = result.replace(/(^|[^\\])\\_(?!_)(.*?)\\_/g, "$1_$2_");

  // Tangani escaped link: \[text\]\(url\) -> [text](url)
  result = result.replace(/\\\[(.*?)\\\]\\\((.*?)\\\)/g, "[$1]($2)");

  return result;
}

/**
 * Validasi URL eksternal agar aman:
 * Hanya menerima protokol http:// dan https:// (mencegah javascript:, data:, vbscript:)
 */
export function sanitizeUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

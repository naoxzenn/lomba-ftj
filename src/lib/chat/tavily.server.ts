/**
 * Klien Tavily Search API.
 *
 * Digunakan oleh Tanya Svāra untuk pertanyaan mode "search" dan "mixed"
 * yang membutuhkan informasi dinamis (jadwal, harga, rekomendasi terkini).
 *
 * Hanya berjalan di server. Jangan import dari komponen React.
 */

export interface TavilyResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

interface TavilySearchResponse {
  results?: Array<{
    title?: string;
    url?: string;
    content?: string;
    score?: number;
  }>;
  error?: string;
}

/** Panjang maksimum konten per hasil Tavily yang dikirim ke AI */
const MAX_CONTENT_LENGTH = 220;

/** Maksimum jumlah hasil Tavily yang disisipkan ke konteks prompt AI */
const MAX_PROMPT_RESULTS = 4;

/** Timeout permintaan ke Tavily: 8 detik */
const TAVILY_TIMEOUT_MS = 8_000;

/**
 * Mencari informasi dinamis melalui Tavily Search API.
 *
 * Mengembalikan array hasil yang sudah divalidasi dan dipotong.
 * Jika terjadi error, mengembalikan array kosong (tidak melempar exception).
 */
export async function searchTavily(query: string, apiKey: string): Promise<TavilyResult[]> {
  if (!query.trim() || !apiKey.trim()) return [];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TAVILY_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: 5,
        include_answer: false,
        include_raw_content: false,
      }),
      signal: controller.signal,
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    console.error("[TanyaSvara:Tavily]", {
      error: isAbort ? "TIMEOUT" : "NETWORK_ERROR",
      message: String(err).slice(0, 200),
    });
    return [];
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    console.error("[TanyaSvara:Tavily]", {
      error: "HTTP_ERROR",
      status: response.status,
    });
    return [];
  }

  let body: TavilySearchResponse;
  try {
    body = (await response.json()) as TavilySearchResponse;
  } catch {
    console.error("[TanyaSvara:Tavily]", { error: "PARSE_ERROR" });
    return [];
  }

  if (!Array.isArray(body.results)) return [];

  const seen = new Set<string>();
  const results: TavilyResult[] = [];

  for (const item of body.results) {
    if (!item.url || typeof item.url !== "string") continue;

    // Validasi URL
    try {
      new URL(item.url);
    } catch {
      continue;
    }

    // Deduplikasi berdasarkan URL
    if (seen.has(item.url)) continue;
    seen.add(item.url);

    const content =
      typeof item.content === "string" ? item.content.slice(0, MAX_CONTENT_LENGTH) : "";
    const title =
      typeof item.title === "string" && item.title.trim() ? item.title.trim() : item.url;
    const score = typeof item.score === "number" ? item.score : 0;

    results.push({ title, url: item.url, content, score });
  }

  return results;
}

/**
 * Memformat hasil Tavily menjadi teks yang dapat disertakan dalam system prompt.
 */
export function formatTavilyResults(results: TavilyResult[]): string {
  if (results.length === 0) return "";

  return results
    .slice(0, MAX_PROMPT_RESULTS)
    .map(
      (r, i) =>
        `[${i + 1}] **${r.title}**\n` +
        `URL: ${r.url}\n` +
        (r.content ? `Ringkasan: ${r.content}` : ""),
    )
    .join("\n\n");
}

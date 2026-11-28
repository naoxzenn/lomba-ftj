import { createServerFn } from "@tanstack/react-start";
import { heritageItems } from "@/lib/heritage";
import { HERITAGE_IDS, SVARA_SYSTEM_INSTRUCTION } from "./system-prompt";
import { classifyMessage } from "./search-mapper";
import { getServerEnv } from "./server-env";
import { callWorkersAI, type WorkersAIMessage } from "./cloudflare-ai.server";
import { searchTavily, formatTavilyResults } from "./tavily.server";
import {
  AskSvaraRequestSchema,
  SvaraResponseSchema,
  RecommendationSchema,
  type AskSvaraRequest,
  type AskSvaraServerResponse,
  type Recommendation,
  type SvaraResponse,
} from "./chat-types";

// ─── Helper: ekstrak rekomendasi dari teks respons ─────────────────────────────

/**
 * Memetakan teks respons ke kartu rekomendasi terstruktur.
 * Mencari apakah nama tempat dalam teks cocok dengan item heritage editorial.
 */
export function extractRecommendations(
  responseText: string,
  matchedHeritageIds: string[],
): Recommendation[] {
  const recs: Recommendation[] = [];
  const seenIds = new Set<string>();

  // Prioritas 1: heritage items yang terdeteksi oleh search-mapper
  for (const id of matchedHeritageIds) {
    if (seenIds.has(id)) continue;
    const item = heritageItems.find((h) => h.id === id);
    if (!item) continue;

    const parsed = RecommendationSchema.safeParse({
      name: item.name,
      description: item.description,
      location: item.location,
      category: item.category,
      heritageId: id,
    });
    if (parsed.success) {
      recs.push(parsed.data);
      seenIds.add(id);
    }
  }

  // Prioritas 2: scan teks respons untuk heritage items yang belum ditambahkan
  const normalizedText = responseText.toLowerCase();
  for (const item of heritageItems) {
    if (seenIds.has(item.id)) continue;
    const mentionedByName = normalizedText.includes(item.name.toLowerCase());
    const mentionedById = HERITAGE_IDS.includes(item.id) && normalizedText.includes(item.id);

    if (mentionedByName || mentionedById) {
      const parsed = RecommendationSchema.safeParse({
        name: item.name,
        description: item.description,
        location: item.location,
        category: item.category,
        heritageId: item.id,
      });
      if (parsed.success) {
        recs.push(parsed.data);
        seenIds.add(item.id);
      }
    }
  }

  return recs;
}

// ─── Helper: ekstrak sources ──────────────────────────────────────────────────

export function extractSources(rawSources?: unknown): SvaraResponse["sources"] {
  if (!Array.isArray(rawSources)) return [];

  const sources: SvaraResponse["sources"] = [];

  for (const item of rawSources) {
    if (item && typeof item === "object" && "url" in item && typeof item.url === "string") {
      try {
        new URL(item.url); // validasi URL
        sources.push({
          title: "title" in item && typeof item.title === "string" ? item.title : item.url,
          url: item.url,
        });
      } catch {
        // abaikan URL tidak valid
      }
    }
  }

  return sources;
}

// ─── Server-side Diagnostic Logging (Aman, tanpa kredensial) ───────────────────

export type DiagnosticCategory =
  | "ENV_MISSING"
  | "API_AUTH_ERROR"
  | "MODEL_UNAVAILABLE"
  | "API_REQUEST_ERROR"
  | "GROUNDING_ERROR"
  | "EMPTY_MODEL_RESPONSE"
  | "RESPONSE_PARSE_ERROR"
  | "SERVER_FUNCTION_ERROR";

export function logSvaraDiagnostic(params: {
  stage: string;
  category: DiagnosticCategory;
  status?: number | undefined;
  message: string;
}) {
  console.error("[TanyaSvara:Server]", {
    stage: params.stage,
    category: params.category,
    status: params.status ?? null,
    message: params.message.slice(0, 240),
  });
}

// ─── Helper: bangun pesan untuk Workers AI ────────────────────────────────────

function buildMessages(params: {
  userMessage: string;
  history: Array<{ role: "user" | "model"; text: string }>;
  searchContext: string;
}): WorkersAIMessage[] {
  const { userMessage, history, searchContext } = params;

  // System prompt utama (sudah memuat Knowledge Base editorial)
  let systemContent = SVARA_SYSTEM_INSTRUCTION;

  if (searchContext) {
    systemContent += `\n\n## Hasil Pencarian Web Terkini:\n${searchContext}`;
  }

  const messages: WorkersAIMessage[] = [{ role: "system", content: systemContent }];

  // Batasi riwayat ke 6 pesan terakhir (maks 600 karakter/pesan) agar latensi tetap terjaga
  const recentHistory = history.slice(-6);
  for (const item of recentHistory) {
    messages.push({
      role: item.role === "model" ? "assistant" : "user",
      content: item.text.slice(0, 600),
    });
  }

  // Pesan terbaru dari pengguna
  messages.push({ role: "user", content: userMessage });

  return messages;
}

// ─── Handler Inti (dapat diuji langsung di Vitest) ────────────────────────────

export async function handleAskSvara(data: AskSvaraRequest): Promise<AskSvaraServerResponse> {
  const totalStart = Date.now();

  // ── 1. Baca environment variable ──────────────────────────────────────────
  const accountId = getServerEnv("CLOUDFLARE_ACCOUNT_ID");
  const apiToken = getServerEnv("CLOUDFLARE_API_TOKEN");
  const aiModel = getServerEnv("CLOUDFLARE_AI_MODEL") ?? "@cf/meta/llama-3.1-8b-instruct";
  const tavilyKey = getServerEnv("TAVILY_API_KEY");

  if (!accountId || !apiToken) {
    logSvaraDiagnostic({
      stage: "env_check",
      category: "ENV_MISSING",
      message: "CLOUDFLARE_ACCOUNT_ID atau CLOUDFLARE_API_TOKEN tidak tersedia.",
    });
    return {
      ok: false,
      error: "Layanan Tanya Svāra belum dikonfigurasi. Silakan hubungi administrator.",
    };
  }

  // ── 2. Klasifikasi pesan (Smart Search) ───────────────────────────────────
  const classification = classifyMessage(data.message);
  const { mode, matchedHeritageIds } = classification;

  // ── 3. Jalankan Tavily Search (hanya untuk mode search dan mixed) ──────────
  let tavilyResults: Awaited<ReturnType<typeof searchTavily>> = [];
  let tavilyDurationMs = 0;
  if ((mode === "search" || mode === "mixed") && tavilyKey) {
    const tavilyStart = Date.now();
    try {
      tavilyResults = await searchTavily(data.message, tavilyKey);
    } catch {
      tavilyResults = [];
    } finally {
      tavilyDurationMs = Date.now() - tavilyStart;
    }
  }

  const searchContext = formatTavilyResults(tavilyResults);

  // ── 4. Bangun array pesan untuk Workers AI ────────────────────────────────
  const messages = buildMessages({
    userMessage: data.message,
    history: data.history,
    searchContext,
  });

  // ── 5. Panggil Cloudflare Workers AI ─────────────────────────────────────
  const aiStart = Date.now();
  let responseText: string;
  try {
    responseText = await callWorkersAI({
      accountId,
      apiToken,
      model: aiModel,
      messages,
      temperature: 0.7,
      maxCompletionTokens: 650,
      reasoningEffort: "medium",
    });
  } catch (err) {
    const workersAiDurationMs = Date.now() - aiStart;
    const errMessage = err instanceof Error ? err.message : String(err);

    const category: DiagnosticCategory = errMessage.startsWith("API_AUTH_ERROR")
      ? "API_AUTH_ERROR"
      : errMessage.startsWith("RATE_LIMIT")
        ? "API_REQUEST_ERROR"
        : errMessage.startsWith("MODEL_UNAVAILABLE")
          ? "MODEL_UNAVAILABLE"
          : errMessage.startsWith("EMPTY_MODEL_RESPONSE")
            ? "EMPTY_MODEL_RESPONSE"
            : errMessage.startsWith("TIMEOUT")
              ? "API_REQUEST_ERROR"
              : "SERVER_FUNCTION_ERROR";

    console.info("[TanyaSvara:Timing]", {
      mode,
      tavilyDurationMs,
      workersAiDurationMs,
      totalDurationMs: Date.now() - totalStart,
      tavilyResultsCount: tavilyResults.length,
      success: false,
    });

    logSvaraDiagnostic({
      stage: "workers_ai_call",
      category,
      message: errMessage,
    });

    const userMessage =
      category === "API_AUTH_ERROR"
        ? "Autentikasi layanan AI gagal. Silakan hubungi administrator."
        : category === "MODEL_UNAVAILABLE"
          ? "Model AI sedang tidak tersedia. Silakan coba beberapa saat lagi."
          : "Terjadi kesalahan saat menghubungi Svāra. Silakan coba lagi.";

    return { ok: false, error: userMessage };
  }

  const workersAiDurationMs = Date.now() - aiStart;
  console.info("[TanyaSvara:Timing]", {
    mode,
    tavilyDurationMs,
    workersAiDurationMs,
    totalDurationMs: Date.now() - totalStart,
    tavilyResultsCount: tavilyResults.length,
    success: true,
  });

  // ── 6. Ekstrak rekomendasi dan sumber ─────────────────────────────────────
  const recommendations = extractRecommendations(responseText, matchedHeritageIds);
  const sources = extractSources(tavilyResults);

  // ── 7. Validasi respons dengan SvaraResponseSchema ────────────────────────
  const parsed = SvaraResponseSchema.safeParse({
    message: responseText,
    mode,
    recommendations,
    sources,
  });

  if (!parsed.success) {
    logSvaraDiagnostic({
      stage: "response_validation",
      category: "RESPONSE_PARSE_ERROR",
      message: parsed.error.message,
    });
    return {
      ok: true,
      data: {
        message: responseText,
        mode,
        recommendations: [],
        sources: [],
      },
    };
  }

  return { ok: true, data: parsed.data };
}

// ─── Server Function: askSvara ─────────────────────────────────────────────────

export const askSvara = createServerFn({ method: "POST" })
  .validator((data: unknown) => AskSvaraRequestSchema.parse(data))
  .handler(async ({ data }): Promise<AskSvaraServerResponse> => handleAskSvara(data));

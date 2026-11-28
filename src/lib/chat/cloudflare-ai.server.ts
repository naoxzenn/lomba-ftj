/**
 * Klien REST API Cloudflare Workers AI.
 *
 * Menggunakan endpoint OpenAI-compatible:
 * POST https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/v1/chat/completions
 *
 * Hanya berjalan di server. Jangan import dari komponen React.
 */

export interface WorkersAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface WorkersAIRequest {
  accountId: string;
  apiToken: string;
  model: string;
  messages: WorkersAIMessage[];
  temperature?: number;
  maxCompletionTokens?: number;
  reasoningEffort?: "low" | "medium" | "high";
}

/** Struktur choice dalam respons OpenAI-compatible Cloudflare Workers AI */
interface WorkersAIChoice {
  index?: number;
  finish_reason?: string | null;
  stop_reason?: string | null;
  message?: {
    role?: string;
    // content bisa string (normal) atau object (content-blocks, terjadi ketika reasoning_effort tidak dikirim)
    content?: string | Record<string, unknown> | null;
    reasoning?: string | null;
    refusal?: string | null;
  };
}

interface WorkersAIResponseBody {
  id?: string;
  object?: string;
  model?: string;
  choices?: WorkersAIChoice[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  error?: {
    code?: number;
    message?: string;
  };
}

/** Timeout permintaan ke Cloudflare Workers AI: 45 detik (aman untuk batas fungsi Vercel 60 detik) */
const WORKERS_AI_TIMEOUT_MS = 45_000;

/**
 * Mengekstrak teks dari field `content` respons Cloudflare Workers AI.
 * - String → dikembalikan langsung.
 * - Array content-blocks (format multimodal) → teks bergabung dari blok bertipe "text".
 * - Null / undefined / tipe lain → kembalikan null.
 */
function extractContentText(raw: unknown): string | null {
  if (typeof raw === "string") return raw;
  if (Array.isArray(raw)) {
    // Format content-blocks: [{type: "text", text: "..."}]
    const parts: string[] = [];
    for (const block of raw) {
      if (
        block &&
        typeof block === "object" &&
        "type" in block &&
        block.type === "text" &&
        "text" in block &&
        typeof block.text === "string"
      ) {
        parts.push(block.text);
      }
    }
    return parts.length > 0 ? parts.join("") : null;
  }
  return null;
}

/**
 * Memanggil Cloudflare Workers AI melalui REST API dan mengembalikan teks respons.
 *
 * @throws Error dengan pesan diagnostik jika permintaan gagal.
 */
export async function callWorkersAI(params: WorkersAIRequest): Promise<string> {
  const {
    accountId,
    apiToken,
    model,
    messages,
    temperature = 0.7,
    maxCompletionTokens = 650,
    reasoningEffort = "medium",
  } = params;

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1/chat/completions`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), WORKERS_AI_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_completion_tokens: maxCompletionTokens,
        reasoning_effort: reasoningEffort,
        stream: false,
      }),
      signal: controller.signal,
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    throw new Error(
      isAbort
        ? "TIMEOUT: Cloudflare Workers AI tidak merespons dalam 45 detik."
        : `NETWORK_ERROR: ${String(err)}`,
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const statusCategory = (() => {
      if (response.status === 400) return "API_REQUEST_ERROR";
      if (response.status === 401 || response.status === 403) return "API_AUTH_ERROR";
      if (response.status === 429) return "RATE_LIMIT";
      if (response.status >= 500) return "MODEL_UNAVAILABLE";
      return "API_REQUEST_ERROR";
    })();

    let errorDetail = `HTTP ${response.status}`;
    try {
      const body = (await response.json()) as WorkersAIResponseBody;
      if (body?.error?.message) {
        errorDetail += `: ${body.error.message.slice(0, 200)}`;
      }
    } catch {
      // abaikan error parsing body
    }

    throw new Error(`${statusCategory}: ${errorDetail}`);
  }

  let body: WorkersAIResponseBody;
  try {
    body = (await response.json()) as WorkersAIResponseBody;
  } catch {
    throw new Error("RESPONSE_PARSE_ERROR: Respons Cloudflare Workers AI bukan JSON valid.");
  }

  const choice = body.choices?.[0];
  const rawContent = choice?.message?.content;
  const finishReason = choice?.finish_reason ?? "unknown";
  const usage = body.usage;

  // Ekstrak teks dari content (string atau content-blocks)
  const content = extractContentText(rawContent);

  if (!content || content.trim() === "") {
    // Log struktur diagnostik tanpa mencetak payload atau credentials
    console.error("[TanyaSvara:EmptyResponse]", {
      httpStatus: response.status,
      choicesCount: body.choices?.length ?? 0,
      hasChoice: !!choice,
      hasMessage: !!choice?.message,
      contentType: typeof rawContent,
      contentIsNull: rawContent === null,
      finishReason,
      promptTokens: usage?.prompt_tokens ?? null,
      completionTokens: usage?.completion_tokens ?? null,
    });
    throw new Error(
      `EMPTY_MODEL_RESPONSE: finish_reason=${finishReason}, contentType=${typeof rawContent}, choices=${body.choices?.length ?? 0}`,
    );
  }

  return content.trim();
}

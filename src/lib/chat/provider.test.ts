import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { callWorkersAI } from "./cloudflare-ai.server";
import { searchTavily, formatTavilyResults } from "./tavily.server";
import { handleAskSvara } from "./ask-svara.server";
import { getServerEnv } from "./server-env";
import { classifyMessage } from "./search-mapper";

describe("getServerEnv", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    globalThis.__env__ = undefined;
  });

  it("membaca dari process.env", () => {
    process.env["TEST_SVARA_KEY"] = "abc123";
    expect(getServerEnv("TEST_SVARA_KEY")).toBe("abc123");
  });

  it("fallback ke globalThis.__env__ jika process.env tidak ada", () => {
    delete process.env["TEST_SVARA_KEY"];
    globalThis.__env__ = { TEST_SVARA_KEY: "worker-val" };
    expect(getServerEnv("TEST_SVARA_KEY")).toBe("worker-val");
  });
});

describe("callWorkersAI", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("mengembalikan teks respons ketika API sukses", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [{ message: { content: "  Keraton Kasunanan didirikan pada 1745.  " } }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const result = await callWorkersAI({
      accountId: "acc-123",
      apiToken: "tok-xyz",
      model: "@cf/meta/llama-3.1-8b-instruct",
      messages: [{ role: "user", content: "Halo" }],
    });

    expect(result).toBe("Keraton Kasunanan didirikan pada 1745.");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.cloudflare.com/client/v4/accounts/acc-123/ai/v1/chat/completions",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer tok-xyz",
        }),
      }),
    );

    const reqBody = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as {
      reasoning_effort?: string;
      max_completion_tokens?: number;
    };
    expect(reqBody.reasoning_effort).toBe("medium");
    expect(reqBody.max_completion_tokens).toBe(650);
  });

  it("mengekstrak teks dari content-blocks (array format)", async () => {
    // Format ini terjadi ketika reasoning_effort tidak dikirim ke model Qwen reasoning
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [
            {
              finish_reason: "length",
              message: {
                role: "assistant",
                content: [
                  { type: "text", text: "Keraton " },
                  { type: "text", text: "Solo didirikan 1745." },
                ],
                reasoning: "Thinking about Keraton history...",
              },
            },
          ],
          usage: { prompt_tokens: 50, completion_tokens: 200, total_tokens: 250 },
        }),
        { status: 200 },
      ),
    );

    const result = await callWorkersAI({
      accountId: "acc-123",
      apiToken: "tok-xyz",
      model: "@cf/qwen/qwen3.8-27b",
      messages: [{ role: "user", content: "Ceritakan sejarah Keraton." }],
    });
    expect(result).toBe("Keraton Solo didirikan 1745.");
  });

  it("melempar EMPTY_MODEL_RESPONSE dengan detail diagnostik ketika content adalah object kosong", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [
            {
              finish_reason: "length",
              message: { role: "assistant", content: {}, reasoning: "Some reasoning" },
            },
          ],
          usage: { prompt_tokens: 100, completion_tokens: 0, total_tokens: 100 },
        }),
        { status: 200 },
      ),
    );

    await expect(
      callWorkersAI({
        accountId: "acc-123",
        apiToken: "tok-xyz",
        model: "@cf/qwen/qwen3.8-27b",
        messages: [{ role: "user", content: "Halo" }],
      }),
    ).rejects.toThrow(/EMPTY_MODEL_RESPONSE.*finish_reason=length/);
  });

  it("melempar EMPTY_MODEL_RESPONSE dengan detail diagnostik ketika choices kosong", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [],
          usage: { prompt_tokens: 50, completion_tokens: 0, total_tokens: 50 },
        }),
        {
          status: 200,
        },
      ),
    );

    await expect(
      callWorkersAI({
        accountId: "acc-123",
        apiToken: "tok-xyz",
        model: "@cf/qwen/qwen3.8-27b",
        messages: [{ role: "user", content: "Halo" }],
      }),
    ).rejects.toThrow(/EMPTY_MODEL_RESPONSE.*choices=0/);
  });

  it("mengabaikan field reasoning dan mengembalikan hanya content", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [
            {
              finish_reason: "stop",
              message: {
                role: "assistant",
                content: "Mangkunegaran berdiri sejak 1757.",
                reasoning: "Proses berpikir model tidak perlu dikembalikan ke user.",
              },
            },
          ],
        }),
        { status: 200 },
      ),
    );

    const result = await callWorkersAI({
      accountId: "acc-123",
      apiToken: "tok-xyz",
      model: "@cf/qwen/qwen3.8-27b",
      messages: [{ role: "user", content: "Mangkunegaran" }],
    });
    expect(result).toBe("Mangkunegaran berdiri sejak 1757.");
    expect(result).not.toContain("Proses berpikir");
  });

  it("melempar error API_AUTH_ERROR pada status 401", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ error: { message: "Invalid token" } }), { status: 401 }),
    );

    await expect(
      callWorkersAI({
        accountId: "acc-123",
        apiToken: "bad-tok",
        model: "@cf/meta/llama-3.1-8b-instruct",
        messages: [{ role: "user", content: "Halo" }],
      }),
    ).rejects.toThrow(/API_AUTH_ERROR/);
  });

  it("melempar error RATE_LIMIT pada status 429", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ error: { message: "Too many requests" } }), { status: 429 }),
    );

    await expect(
      callWorkersAI({
        accountId: "acc-123",
        apiToken: "tok-xyz",
        model: "@cf/meta/llama-3.1-8b-instruct",
        messages: [{ role: "user", content: "Halo" }],
      }),
    ).rejects.toThrow(/RATE_LIMIT/);
  });

  it("melempar error EMPTY_MODEL_RESPONSE jika konten kosong", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ choices: [{ message: { content: "   " } }] }), {
        status: 200,
      }),
    );

    await expect(
      callWorkersAI({
        accountId: "acc-123",
        apiToken: "tok-xyz",
        model: "@cf/meta/llama-3.1-8b-instruct",
        messages: [{ role: "user", content: "Halo" }],
      }),
    ).rejects.toThrow(/EMPTY_MODEL_RESPONSE/);
  });
});

describe("searchTavily", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("mengembalikan hasil tervalidasi dan terpotong", async () => {
    const longContent = "a".repeat(500);
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          results: [
            {
              title: "Kopi Solo",
              url: "https://example.com/kopi-solo",
              content: longContent,
              score: 0.9,
            },
            {
              title: "Duplikat",
              url: "https://example.com/kopi-solo",
              content: "duplikat",
              score: 0.8,
            },
            {
              title: "URL Tidak Valid",
              url: "bukan-url",
              content: "invalid",
              score: 0.5,
            },
          ],
        }),
        { status: 200 },
      ),
    );

    const results = await searchTavily("coffee shop solo", "tvly-key");
    expect(results).toHaveLength(1);
    expect(results[0]?.title).toBe("Kopi Solo");
    expect(results[0]?.content).toHaveLength(220);
  });

  it("mengembalikan array kosong jika Tavily error 500", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Server Error", { status: 500 }),
    );
    const results = await searchTavily("coffee shop solo", "tvly-key");
    expect(results).toEqual([]);
  });

  it("formatTavilyResults menghasilkan string terstruktur", () => {
    const formatted = formatTavilyResults([
      { title: "Judul", url: "https://example.com", content: "Isi ringkas", score: 1 },
    ]);
    expect(formatted).toContain("**Judul**");
    expect(formatted).toContain("https://example.com");
    expect(formatted).toContain("Isi ringkas");
  });
});

describe("handleAskSvara — integrasi Smart Search + Cloudflare AI + Tavily", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.restoreAllMocks();
    process.env["CLOUDFLARE_ACCOUNT_ID"] = "acc-test";
    process.env["CLOUDFLARE_API_TOKEN"] = "tok-test";
    process.env["CLOUDFLARE_AI_MODEL"] = "@cf/meta/llama-3.1-8b-instruct";
    process.env["TAVILY_API_KEY"] = "tvly-test";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("jalur knowledge: tidak memanggil Tavily dan menyertakan rekomendasi heritage", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [{ message: { content: "Keraton Kasunanan Surakarta didirikan pada 1745." } }],
        }),
        { status: 200 },
      ),
    );

    const res = await handleAskSvara({
      message: "Ceritakan sejarah Keraton Kasunanan Surakarta.",
      history: [],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("api.cloudflare.com");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.mode).toBe("knowledge");
      expect(res.data.sources).toHaveLength(0);
      expect(res.data.recommendations.some((r) => r.heritageId === "keraton")).toBe(true);
    }
  });

  it("jalur search: memanggil Tavily lalu Cloudflare AI dan menyertakan sources", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            results: [
              {
                title: "5 Coffee Shop Hidden Gem Solo",
                url: "https://example.com/coffee-solo",
                content: "Rekomendasi kedai kopi tersembunyi di Solo.",
                score: 0.95,
              },
            ],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            choices: [
              {
                message: {
                  content:
                    "Berikut beberapa hidden gem coffee shop di Solo yang bisa kamu kunjungi.",
                },
              },
            ],
          }),
          { status: 200 },
        ),
      );

    const res = await handleAskSvara({
      message: "Rekomendasikan hidden gem coffee shop di Solo.",
      history: [],
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe("https://api.tavily.com/search");
    expect(String(fetchMock.mock.calls[1]?.[0])).toContain("api.cloudflare.com");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.mode).toBe("search");
      expect(res.data.sources).toHaveLength(1);
      expect(res.data.sources[0]?.url).toBe("https://example.com/coffee-solo");
    }
  });

  it("graceful fallback jika Tavily gagal pada jalur search", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("Error", { status: 503 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: "Maaf, informasi terkini sedang terbatas." } }],
          }),
          { status: 200 },
        ),
      );

    const res = await handleAskSvara({
      message: "Rekomendasikan hidden gem coffee shop di Solo.",
      history: [],
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.mode).toBe("search");
      expect(res.data.sources).toEqual([]);
    }
  });

  it("mengembalikan ok: false jika env Cloudflare belum dikonfigurasi", async () => {
    delete process.env["CLOUDFLARE_ACCOUNT_ID"];

    const res = await handleAskSvara({
      message: "Ceritakan sejarah Keraton.",
      history: [],
    });

    expect(res.ok).toBe(false);
  });

  it("menyertakan hasil Tavily ke system prompt Workers AI pada jalur search", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            results: [
              {
                title: "Festival Budaya Solo Minggu Ini",
                url: "https://example.com/festival-solo",
                content: "Pentas tari dan gamelan di Taman Balekambang.",
                score: 0.92,
              },
            ],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: "Minggu ini ada pentas di Taman Balekambang." } }],
          }),
          { status: 200 },
        ),
      );

    await handleAskSvara({
      message: "Apa saja acara budaya yang sedang berlangsung di Solo minggu ini?",
      history: [],
    });

    const workersInit = fetchMock.mock.calls[1]?.[1];
    const workersBody = JSON.parse(String(workersInit?.body)) as {
      messages: Array<{ role: string; content: string }>;
    };
    const systemMsg = workersBody.messages.find((m) => m.role === "system")?.content ?? "";

    expect(systemMsg).toContain("Hasil Pencarian Web Terkini");
    expect(systemMsg).toContain("Festival Budaya Solo Minggu Ini");
    expect(systemMsg).toContain("Pentas tari dan gamelan di Taman Balekambang.");
  });

  it("menangani hasil pencarian Tavily kosong dengan aman", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response(JSON.stringify({ results: [] }), { status: 200 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: "Belum ada jadwal acara yang ditemukan." } }],
          }),
          { status: 200 },
        ),
      );

    const res = await handleAskSvara({
      message: "Apa saja acara budaya yang sedang berlangsung di Solo minggu ini?",
      history: [],
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.mode).toBe("search");
      expect(res.data.sources).toEqual([]);
    }
  });

  it("menangani kegagalan Workers AI tanpa membocorkan kredensial", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          error: { message: "Auth failed for tok-test on acc-test" },
        }),
        { status: 401 },
      ),
    );

    const res = await handleAskSvara({
      message: "Ceritakan sejarah Keraton Kasunanan Surakarta.",
      history: [],
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).not.toContain("tok-test");
      expect(res.error).not.toContain("acc-test");
      expect(res.error).not.toContain("tvly-test");
    }
  });
});

describe("E2E Smart Search Classification — 6 Skenario Uji", () => {
  it("S1 Knowledge: Ceritakan sejarah Keraton Kasunanan Surakarta.", () => {
    const c = classifyMessage("Ceritakan sejarah Keraton Kasunanan Surakarta.");
    expect(c.mode).toBe("knowledge");
    expect(c.matchedHeritageIds).toContain("keraton");
  });

  it("S2 Knowledge: Mengapa Surakarta sering disebut Solo?", () => {
    const c = classifyMessage("Mengapa Surakarta sering disebut Solo?");
    expect(c.mode).toBe("knowledge");
  });

  it("S3 Search: Apa saja acara budaya yang sedang berlangsung di Solo minggu ini?", () => {
    const c = classifyMessage("Apa saja acara budaya yang sedang berlangsung di Solo minggu ini?");
    expect(c.mode).toBe("search");
  });

  it("S4 Search: Rekomendasikan tempat wisata budaya di Solo yang menarik untuk dikunjungi.", () => {
    const c = classifyMessage(
      "Rekomendasikan tempat wisata budaya di Solo yang menarik untuk dikunjungi.",
    );
    expect(c.mode).toBe("search");
  });

  it("S5 Mixed: sejarah Pura Mangkunegaran + harga tiket sekarang", () => {
    const c = classifyMessage(
      "Ceritakan sejarah Pura Mangkunegaran dan berapa harga tiket masuknya sekarang?",
    );
    expect(c.mode).toBe("mixed");
    expect(c.matchedHeritageIds).toContain("mangkunegaran");
  });

  it("S6 Off-topic: Bagaimana cara membuat aplikasi e-commerce?", () => {
    const c = classifyMessage("Bagaimana cara membuat aplikasi e-commerce?");
    expect(c.mode).toBe("knowledge");
    expect(c.useSearchGrounding).toBe(false);
  });
});

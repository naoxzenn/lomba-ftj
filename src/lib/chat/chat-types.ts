import { z } from "zod";

// ─── Search Mode ───────────────────────────────────────────────────────────────

export const SearchModeSchema = z.enum(["knowledge", "search", "mixed"]);
export type SearchMode = z.infer<typeof SearchModeSchema>;

// ─── Rekomendasi tempat ─────────────────────────────────────────────────────────

export const RecommendationSchema = z.object({
  /** Nama tempat / kegiatan */
  name: z.string(),
  /** Deskripsi singkat satu–dua kalimat */
  description: z.string(),
  /** Lokasi jika tersedia */
  location: z.string().optional(),
  /** Kategori: Situs Bersejarah, Eksotis & Budaya, Kuliner, Hiburan, dsb. */
  category: z.string(),
  /** URL sumber web jika dari Search Grounding */
  sourceUrl: z.string().url().optional(),
  /**
   * ID yang cocok dengan heritageItems dari heritage.ts.
   * Hanya diisi jika tempat ini PERSIS sama dengan salah satu item editorial.
   */
  heritageId: z
    .enum([
      "keraton",
      "mangkunegaran",
      "vastenburg",
      "museum",
      "laweyan",
      "kauman",
      "batik",
      "seni",
    ])
    .optional(),
});
export type Recommendation = z.infer<typeof RecommendationSchema>;

// ─── Sumber pencarian ───────────────────────────────────────────────────────────

export const SourceSchema = z.object({
  title: z.string(),
  url: z.string().url(),
});
export type Source = z.infer<typeof SourceSchema>;

// ─── Respons API Tanya Svāra ────────────────────────────────────────────────────

export const SvaraResponseSchema = z.object({
  /** Narasi jawaban utama chatbot */
  message: z.string(),
  /** Mode pencarian yang digunakan */
  mode: SearchModeSchema,
  /** Daftar rekomendasi tempat / aktivitas (opsional) */
  recommendations: z.array(RecommendationSchema).default([]),
  /** Sumber dari Google Search Grounding (opsional) */
  sources: z.array(SourceSchema).default([]),
});
export type SvaraResponse = z.infer<typeof SvaraResponseSchema>;

// ─── Request payload dari client ────────────────────────────────────────────────

/** Satu item riwayat percakapan (hanya disimpan sementara di client) */
export const MessageHistoryItemSchema = z.object({
  role: z.enum(["user", "model"]),
  text: z.string(),
});
export type MessageHistoryItem = z.infer<typeof MessageHistoryItemSchema>;

export const AskSvaraRequestSchema = z.object({
  /** Pesan terbaru dari pengguna */
  message: z
    .string()
    .min(1, "Pesan tidak boleh kosong")
    .max(500, "Pesan terlalu panjang — maksimal 500 karakter"),
  /** Riwayat percakapan sebelumnya, disimpan sementara di client */
  history: z.array(MessageHistoryItemSchema).max(20).default([]),
});
export type AskSvaraRequest = z.infer<typeof AskSvaraRequestSchema>;

// ─── Respons server function (wrapper) ────────────────────────────────────────

export const AskSvaraServerResponseSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true), data: SvaraResponseSchema }),
  z.object({ ok: z.literal(false), error: z.string() }),
]);
export type AskSvaraServerResponse = z.infer<typeof AskSvaraServerResponseSchema>;

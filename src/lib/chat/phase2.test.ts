import { describe, it, expect } from "vitest";
import { classifyMessage, detectHeritageIds, needsDynamicSearch } from "./search-mapper";
import { AskSvaraRequestSchema, SvaraResponseSchema } from "./chat-types";

// ─── Skenario Smart Search Mapper ─────────────────────────────────────────────

describe("Smart Search Mapper — classifyMessage", () => {
  // Skenario 1: Pertanyaan knowledge murni — heritage editorial
  it("S1: sejarah Keraton → mode: knowledge, grounding: false", () => {
    const result = classifyMessage("Ceritakan sejarah Keraton Kasunanan Surakarta.");
    expect(result.mode).toBe("knowledge");
    expect(result.useSearchGrounding).toBe(false);
    expect(result.matchedHeritageIds).toContain("keraton");
  });

  // Skenario 2: Perbandingan dua heritage editorial
  it("S2: perbedaan Keraton vs Mangkunegaran → mode: knowledge, grounding: false", () => {
    const result = classifyMessage("Apa perbedaan Keraton Surakarta dan Pura Mangkunegaran?");
    expect(result.mode).toBe("knowledge");
    expect(result.useSearchGrounding).toBe(false);
    expect(result.matchedHeritageIds).toContain("keraton");
    expect(result.matchedHeritageIds).toContain("mangkunegaran");
  });

  // Skenario 3: Makna batik — knowledge base
  it("S3: makna batik klasik Solo → mode: knowledge, grounding: false", () => {
    const result = classifyMessage("Apa makna batik klasik Solo?");
    expect(result.mode).toBe("knowledge");
    expect(result.useSearchGrounding).toBe(false);
    expect(result.matchedHeritageIds).toContain("batik");
  });

  // Skenario 4: Hidden gem coffee shop — search murni
  it("S4: hidden gem coffee shop → mode: search, grounding: true", () => {
    const result = classifyMessage("Rekomendasikan hidden gem coffee shop di Solo.");
    expect(result.mode).toBe("search");
    expect(result.useSearchGrounding).toBe(true);
    expect(result.matchedHeritageIds).toHaveLength(0);
  });

  // Skenario 5: Acara budaya terkini — search murni
  it("S5: acara budaya sekarang → mode: search, grounding: true", () => {
    const result = classifyMessage("Ada acara budaya apa di Solo sekarang?");
    expect(result.mode).toBe("search");
    expect(result.useSearchGrounding).toBe(true);
  });

  // Skenario 6: Setelah dari Keraton — mixed (heritage + dinamis)
  it("S6: tempat setelah dari Keraton → mode: mixed, grounding: true", () => {
    const result = classifyMessage(
      "Tempat apa yang cocok dikunjungi setelah melihat Keraton Surakarta?",
    );
    expect(result.mode).toBe("mixed");
    expect(result.useSearchGrounding).toBe(true);
    expect(result.matchedHeritageIds).toContain("keraton");
  });

  // Skenario 7: Di luar konteks Surakarta
  it("S7: pertanyaan tentang Jakarta → mode: knowledge, grounding: false", () => {
    const result = classifyMessage("Rekomendasi tempat wisata di Jakarta dong.");
    // Off-topic: tidak aktifkan grounding, biarkan persona menjawab
    expect(result.useSearchGrounding).toBe(false);
  });
});

// ─── Skenario helper functions ─────────────────────────────────────────────────

describe("detectHeritageIds", () => {
  it("mengenali 'wayang' sebagai seni", () => {
    expect(detectHeritageIds("ceritakan tentang wayang di Solo")).toContain("seni");
  });

  it("mengenali 'canting' sebagai batik dan laweyan", () => {
    const ids = detectHeritageIds("proses membatik dengan canting di laweyan");
    expect(ids).toContain("batik");
    expect(ids).toContain("laweyan");
  });

  it("mengembalikan array kosong untuk teks non-heritage", () => {
    expect(detectHeritageIds("mau makan siang di mana ya?")).toHaveLength(0);
  });
});

describe("needsDynamicSearch", () => {
  it("mendeteksi 'jadwal' sebagai dinamis", () => {
    expect(needsDynamicSearch("jadwal pertunjukan wayang bulan ini")).toBe(true);
  });

  it("mendeteksi 'harga tiket' sebagai dinamis", () => {
    expect(needsDynamicSearch("berapa harga tiket masuk keraton?")).toBe(true);
  });

  it("tidak mendeteksi pertanyaan sejarah sebagai dinamis", () => {
    expect(needsDynamicSearch("kapan keraton surakarta didirikan?")).toBe(false);
  });
});

// ─── Skenario validasi Zod schemas ────────────────────────────────────────────

describe("AskSvaraRequestSchema — validasi input", () => {
  // Skenario 8a: Pesan kosong
  it("menolak pesan kosong", () => {
    const result = AskSvaraRequestSchema.safeParse({ message: "" });
    expect(result.success).toBe(false);
  });

  // Skenario 8b: Pesan terlalu panjang
  it("menolak pesan lebih dari 500 karakter", () => {
    const result = AskSvaraRequestSchema.safeParse({ message: "a".repeat(501) });
    expect(result.success).toBe(false);
  });

  // Skenario 8c: Pesan valid
  it("menerima pesan valid tanpa history", () => {
    const result = AskSvaraRequestSchema.safeParse({
      message: "Ceritakan tentang Keraton Solo.",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.history).toHaveLength(0);
    }
  });

  // Skenario 8d: History terlalu panjang
  it("menolak history lebih dari 20 item", () => {
    const result = AskSvaraRequestSchema.safeParse({
      message: "Halo",
      history: Array.from({ length: 21 }, (_, i) => ({
        role: i % 2 === 0 ? "user" : "model",
        text: "pesan",
      })),
    });
    expect(result.success).toBe(false);
  });
});

describe("SvaraResponseSchema — validasi output", () => {
  it("menerima respons valid dengan field minimal", () => {
    const result = SvaraResponseSchema.safeParse({
      message: "Keraton Kasunanan didirikan pada 1745.",
      mode: "knowledge",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.recommendations).toHaveLength(0);
      expect(result.data.sources).toHaveLength(0);
    }
  });

  it("menolak mode yang tidak valid", () => {
    const result = SvaraResponseSchema.safeParse({
      message: "test",
      mode: "invalid_mode",
    });
    expect(result.success).toBe(false);
  });

  it("menolak sourceUrl yang bukan URL valid", () => {
    const result = SvaraResponseSchema.safeParse({
      message: "test",
      mode: "search",
      recommendations: [
        {
          name: "Tempat A",
          description: "Deskripsi",
          category: "Kuliner",
          sourceUrl: "bukan-url",
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("menerima rekomendasi dengan heritageId valid", () => {
    const result = SvaraResponseSchema.safeParse({
      message: "Keraton sangat indah.",
      mode: "knowledge",
      recommendations: [
        {
          name: "Keraton Kasunanan Surakarta",
          description: "Pusat budaya Jawa.",
          location: "Baluwarti, Pasar Kliwon",
          category: "Situs Bersejarah",
          heritageId: "keraton",
        },
      ],
    });
    expect(result.success).toBe(true);
  });
});

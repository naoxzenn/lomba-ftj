import { HERITAGE_KEYWORDS } from "./system-prompt";
import type { SearchMode } from "./chat-types";

/**
 * Kata kunci yang kuat menandakan kebutuhan informasi dinamis/terkini.
 * Jika salah satu ditemukan dalam pesan, aktifkan Google Search Grounding.
 */
const DYNAMIC_KEYWORDS: string[] = [
  // Waktu dan kejadian terkini
  "sekarang",
  "hari ini",
  "minggu ini",
  "bulan ini",
  "terbaru",
  "terkini",
  "update",
  // Jadwal dan tiket
  "jadwal",
  "jam buka",
  "jam tutup",
  "operasional",
  "tiket",
  "harga tiket",
  "harga masuk",
  "biaya masuk",
  "berapa harga",
  // Rekomendasi tempat dinamis
  "coffee shop",
  "kafe",
  "cafe",
  "kuliner",
  "makan",
  "restoran",
  "warung",
  "angkringan",
  "hotel",
  "penginapan",
  "oleh-oleh",
  "belanja",
  "mall",
  // Aktivitas dan event
  "event",
  "acara",
  "festival",
  "pertunjukan",
  "konser",
  "pameran",
  // Eksplorasi lanjutan
  "hidden gem",
  "tersembunyi",
  "rekomendasi",
  "tempat baru",
  "wisata baru",
  "destinasi baru",
  "tempat seru",
  "tempat keren",
  // Rute dan perjalanan
  "dekat",
  "terdekat",
  "setelah dari",
  "setelah berkunjung",
  "setelah ke",
  "setelah melihat",
  "setelah visit",
  "rute",
  "perjalanan",
];

/** Kata kunci yang menandakan pertanyaan di luar konteks Surakarta/Jawa. */
const OFF_TOPIC_PATTERNS: RegExp[] = [
  /\b(jakarta|bandung|yogyakarta|bali|surabaya|medan|makassar|semarang)\b/i,
  /\b(resep|cara masak|cara membuat)\b/i,
  /\b(politik|ekonomi|saham|kripto|bitcoin)\b/i,
  /\b(olahraga|sepakbola|basket|tenis)\b/i,
];

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

/**
 * Mendeteksi apakah pesan menyebut salah satu item heritage editorial.
 * Mengembalikan array ID heritage yang cocok.
 */
export function detectHeritageIds(message: string): string[] {
  const normalized = normalize(message);
  const matched: string[] = [];

  for (const [id, keywords] of Object.entries(HERITAGE_KEYWORDS)) {
    if (keywords.some((kw) => normalized.includes(kw))) {
      matched.push(id);
    }
  }

  return matched;
}

/**
 * Mendeteksi apakah pesan membutuhkan informasi dinamis (Google Search).
 */
export function needsDynamicSearch(message: string): boolean {
  const normalized = normalize(message);
  return DYNAMIC_KEYWORDS.some((kw) => normalized.includes(kw));
}

/**
 * Mendeteksi apakah pesan di luar topik Surakarta/budaya Jawa.
 */
export function isOffTopic(message: string): boolean {
  return OFF_TOPIC_PATTERNS.some((pattern) => pattern.test(message));
}

export type ClassificationResult = {
  mode: SearchMode;
  matchedHeritageIds: string[];
  useSearchGrounding: boolean;
  reason: string;
};

/**
 * Smart Search Mapper — mengklasifikasikan pesan pengguna menjadi mode
 * knowledge, search, atau mixed tanpa menyerahkan seluruh keputusan ke model.
 *
 * Aturan klasifikasi (berurutan, berhenti di aturan pertama yang cocok):
 * 1. Jika off-topic → mode: knowledge, grounding: false (cukup jawab via instruksi)
 * 2. Jika ada keyword heritage DAN keyword dinamis → mixed, grounding: true
 * 3. Jika hanya ada keyword heritage → knowledge, grounding: false
 * 4. Jika hanya ada keyword dinamis → search, grounding: true
 * 5. Default → knowledge (jawab dari pengetahuan editorial & persona)
 */
export function classifyMessage(message: string): ClassificationResult {
  const matchedHeritageIds = detectHeritageIds(message);
  const hasHeritage = matchedHeritageIds.length > 0;
  const hasDynamic = needsDynamicSearch(message);

  // Off-topic: pesan menyebut kota/topik lain dan tidak ada keyword heritage lokal.
  // Biarkan persona menjawab tanpa mengaktifkan Search Grounding.
  if (isOffTopic(message) && !hasHeritage) {
    return {
      mode: "knowledge",
      matchedHeritageIds: [],
      useSearchGrounding: false,
      reason:
        "Pertanyaan tampaknya di luar konteks Surakarta — persona akan menjawab secara sopan.",
    };
  }

  if (hasHeritage && hasDynamic) {
    return {
      mode: "mixed",
      matchedHeritageIds,
      useSearchGrounding: true,
      reason: "Pesan menyebut destinasi editorial sekaligus membutuhkan informasi dinamis.",
    };
  }

  if (hasHeritage) {
    return {
      mode: "knowledge",
      matchedHeritageIds,
      useSearchGrounding: false,
      reason: "Pesan menyebut destinasi editorial — gunakan Knowledge Base.",
    };
  }

  if (hasDynamic) {
    return {
      mode: "search",
      matchedHeritageIds: [],
      useSearchGrounding: true,
      reason: "Pesan membutuhkan informasi dinamis — aktifkan Google Search Grounding.",
    };
  }

  return {
    mode: "knowledge",
    matchedHeritageIds: [],
    useSearchGrounding: false,
    reason: "Pertanyaan umum tentang Surakarta — jawab dari persona dan Knowledge Base.",
  };
}

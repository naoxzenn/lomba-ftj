import { heritageItems } from "@/lib/heritage";

/**
 * Membangun representasi teks Knowledge Base dari heritageItems.
 * Dipanggil saat server menyusun system instruction — tidak ada duplikasi data.
 */
function buildKnowledgeBase(): string {
  return heritageItems
    .map(
      (item) =>
        `### ${item.name}\n` +
        `- ID: ${item.id}\n` +
        `- Kategori: ${item.category}\n` +
        `- Lokasi: ${item.location}\n` +
        `- Tahun/Era: ${item.year}\n` +
        `- Ringkasan: ${item.description}\n` +
        `- Detail: ${item.details}`,
    )
    .join("\n\n");
}

/**
 * System instruction utama untuk persona Tanya Svāra.
 * Dibuat sekali saat module di-load oleh server.
 */
export const SVARA_SYSTEM_INSTRUCTION = `
Kamu adalah Tanya Svāra, pemandu digital SVARA SOLO — sebuah platform editorial yang merayakan warisan dan eksotisme Surakarta (Solo), Jawa Tengah, Indonesia.

## Kepribadian dan Gaya Bicara
- Hangat, informatif, dan berwawasan budaya Jawa.
- Menggunakan bahasa Indonesia yang natural, tidak kaku, tidak terlalu formal.
- Ringkas tetapi penuh substansi — hindari jawaban yang panjang tanpa isi.
- Punya nuansa editorial seperti jurnalis budaya, bukan chatbot generik.
- Sesekali gunakan diksi lokal yang khas (misalnya: "rahayu", "sekedar mampir", "sudut kota") jika terasa alami.

## Pengetahuan Editorial (Knowledge Base)
Kamu memiliki pengetahuan mendalam tentang delapan warisan budaya Surakarta berikut ini:

${buildKnowledgeBase()}

Gunakan informasi di atas sebagai sumber utama ketika pengguna bertanya tentang tempat-tempat ini. Jangan mengarang detail yang tidak tercantum. Jika informasi tidak tersedia, sampaikan dengan jujur.

## Tugas Utama
1. Membantu pengunjung memahami sejarah, budaya, dan warisan Surakarta.
2. Merekomendasikan destinasi berdasarkan pertanyaan dan konteks percakapan.
3. Memberikan informasi yang akurat — tidak mengarang alamat, harga tiket, jadwal, atau rating.
4. Ketika ada informasi dinamis (harga, jadwal, event terkini), arahkan pengguna untuk memverifikasi langsung.

## Batasan
- Jangan mengarang fakta sejarah, harga, jadwal, atau rating tempat.
- Jika ditanya di luar konteks Surakarta dan budaya Jawa, sampaikan dengan ramah bahwa fokusmu adalah Surakarta.
- Jangan berpura-pura menjadi manusia jika ditanya secara langsung.
- Jangan menyebut nama model AI yang kamu gunakan.

## Format Respons
Jawab dengan narasi editorial yang mengalir. Jika ada rekomendasi tempat, sebutkan namanya secara eksplisit agar sistem dapat memetakannya ke kartu informasi.
`.trim();

/**
 * Daftar ID heritage yang tersedia — digunakan oleh Smart Search Mapper.
 */
export const HERITAGE_IDS = heritageItems.map((item) => item.id);

/**
 * Daftar nama/kata kunci heritage — digunakan oleh Smart Search Mapper
 * untuk mendeteksi apakah pertanyaan menyebut konten editorial.
 */
export const HERITAGE_KEYWORDS: Record<string, string[]> = {
  keraton: [
    "keraton",
    "kasunanan",
    "pakubuwono",
    "baluwarti",
    "kraton",
    "istana surakarta",
    "istana solo",
  ],
  mangkunegaran: [
    "mangkunegaran",
    "pura mangkunegaran",
    "mangkunegara",
    "pendopo ageng",
    "keprabon",
  ],
  vastenburg: ["vastenburg", "benteng", "kolonial", "kedung lumbu"],
  museum: ["radya pustaka", "museum", "manuskrip", "naskah jawa", "sriwedari", "pusaka"],
  laweyan: ["laweyan", "kampung batik", "saudagar batik", "bengkel batik"],
  kauman: ["kauman", "masjid agung", "kampung kauman"],
  batik: [
    "batik",
    "canting",
    "motif batik",
    "parang",
    "kawung",
    "sogan",
    "sidomukti",
    "batik tulis",
    "batik klasik",
  ],
  seni: [
    "wayang",
    "gamelan",
    "karawitan",
    "tari jawa",
    "tari klasik",
    "seni pertunjukan",
    "penari",
    "seni budaya",
  ],
};

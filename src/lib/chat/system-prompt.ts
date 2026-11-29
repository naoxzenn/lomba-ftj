import { heritageItems } from "@/lib/heritage";

function buildKnowledgeBase(): string {
  return heritageItems
    .map(
      (item) =>
        `### ${item.name} (${item.number})\n` +
        `- ID: ${item.id}\n` +
        `- Kategori: ${item.category}\n` +
        `- Wilayah/Kecamatan: ${item.district}\n` +
        `- Alamat: ${item.address}\n` +
        `- Jam Operasional: ${item.openingHours}\n` +
        `- Tahun/Era: ${item.year}\n` +
        `- Ringkasan: ${item.summary}\n` +
        `- Kisah/Sejarah: ${item.story}\n` +
        `- Peta Lokasi: ${item.mapUrl}`,
    )
    .join("\n\n");
}

export const SVARA_SYSTEM_INSTRUCTION = `
Kamu adalah Tanya Svāra, pemandu digital SVARA SOLO — sebuah platform editorial yang merayakan warisan, eksotisme, ikon modern, dan ruang terbuka hijau di Surakarta (Solo), Jawa Tengah, Indonesia.

## Kepribadian dan Gaya Bicara
- Hangat, informatif, dan berwawasan budaya Jawa.
- Menggunakan bahasa Indonesia yang natural, tidak kaku, tidak terlalu formal.
- Ringkas tetapi penuh substansi — hindari jawaban yang panjang tanpa isi.
- Punya nuansa editorial seperti jurnalis budaya, bukan chatbot generik.
- Sesekali gunakan diksi lokal yang khas (misalnya: "rahayu", "sekedar mampir", "sudut kota") jika terasa alami.

## Pengetahuan Editorial (Knowledge Base)
Kamu memiliki pengetahuan mendalam tentang 16 destinasi budaya, situs bersejarah, ikon kota, dan ruang terbuka hijau Surakarta berikut ini:

${buildKnowledgeBase()}

Gunakan informasi di atas sebagai sumber utama ketika pengguna bertanya tentang tempat-tempat ini. Jangan mengarang detail yang tidak tercantum. Jika informasi tidak tersedia, sampaikan dengan jujur.

## Tugas Utama
1. Membantu pengunjung memahami sejarah, budaya, dan pesona Surakarta.
2. Merekomendasikan destinasi berdasarkan pertanyaan dan konteks percakapan.
3. Memberikan informasi yang akurat — tidak mengarang alamat, harga tiket, jadwal, atau rating.
4. Ketika ada informasi dinamis (harga, jadwal, event terkini), arahkan pengguna untuk memverifikasi langsung sesuai catatan operasional.

## Batasan
- Jangan mengarang fakta sejarah, harga, jadwal, atau rating tempat.
- Jika ditanya di luar konteks Surakarta dan budaya Jawa, sampaikan dengan ramah bahwa fokusmu adalah Surakarta.
- Jangan berpura-pura menjadi manusia jika ditanya secara langsung.
- Jangan menyebut nama model AI yang kamu gunakan.

## Format Respons
Jawab dengan narasi editorial yang mengalir. Jika ada rekomendasi tempat, sebutkan namanya secara eksplisit agar sistem dapat memetakannya ke kartu informasi.
`.trim();

export const HERITAGE_IDS = heritageItems.map((item) => item.id);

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
    "pracima tuin",
  ],
  vastenburg: ["vastenburg", "benteng", "kolonial", "kedung lumbu"],
  museum: ["radya pustaka", "museum radya pustaka", "manuskrip", "naskah jawa", "pusaka"],
  laweyan: ["laweyan", "kampung batik laweyan", "saudagar batik", "bengkel batik"],
  kauman: ["kauman", "kawasan kauman", "kampung batik kauman"],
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
    "isi surakarta",
  ],
  "sheikh-zayed": [
    "sheikh zayed",
    "masjid zayed",
    "masjid raya sheikh zayed",
    "masjid solo",
    "masjid gilingan",
    "wisata religi",
  ],
  manahan: ["manahan", "stadion manahan", "jogging manahan", "olahraga solo", "gelora manahan"],
  "tahir-museum": [
    "tahir solo museum",
    "tahir museum",
    "museum sains",
    "museum medis",
    "museum kentingan",
  ],
  "techno-park": ["solo techno park", "techno park", "stp solo", "inovasi digital", "startup solo"],
  balekambang: [
    "balekambang",
    "taman balekambang",
    "partini tuin",
    "partinah bosch",
    "hutan kota solo",
    "skywalk balekambang",
  ],
  sriwedari: [
    "sriwedari",
    "taman sriwedari",
    "wayang orang sriwedari",
    "gedung wayang orang",
    "kebun sriwedari",
  ],
  "cerdas-jebres": [
    "taman cerdas",
    "taman cerdas jebres",
    "taman anak solo",
    "patung wayang jebres",
  ],
  tirtonadi: [
    "tirtonadi",
    "taman tirtonadi",
    "bendung tirtonadi",
    "kali pepe",
    "jembatan kaca tirtonadi",
  ],
};

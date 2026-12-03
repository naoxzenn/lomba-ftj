import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, BookOpen, Compass, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/referensi")({
  head: () => ({
    meta: [
      { title: "Referensi & Sumber Aset — SVARA SOLO" },
      {
        name: "description",
        content:
          "Arsip dokumentasi, referensi linimasa sejarah, sumber foto destinasi, serta atribusi peta, ornamen, dan pustaka SVARA SOLO.",
      },
    ],
  }),
  component: ReferensiPage,
});

type TimelineReference = {
  year: string;
  title: string;
  sourceLabel: string;
  sourceUrl?: string;
};

type PhotoReference = {
  title: string;
  src: string;
  sourceLabel: string;
  sourceUrl?: string;
};

type LibraryAttribution = {
  category: string;
  title: string;
  detail: string;
  url?: string;
  linkLabel?: string;
};

const TIMELINE_REFERENCES: TimelineReference[] = [
  {
    year: "1745",
    title: "Lahirnya Surakarta",
    sourceLabel: "detik.com",
    sourceUrl:
      "https://www.detik.com/jateng/budaya/d-6558477/sejarah-keraton-surakarta-bermula-dari-kartasura-yang-rusak",
  },
  {
    year: "1757",
    title: "Pura Mangkunegaran",
    sourceLabel: "mangkunegaran.id",
    sourceUrl: "https://mangkunegaran.id/about-us",
  },
  {
    year: "1890",
    title: "Museum Radya Pustaka",
    sourceLabel: "indonesiakaya.com",
    sourceUrl:
      "https://indonesiakaya.com/pustaka-indonesia/museum-radya-pustaka-museum-tertua-di-indonesia",
  },
  {
    year: "KINI",
    title: "Warisan yang Hidup",
    sourceLabel: "Narasi editorial oleh Tim SVARA SOLO",
  },
];

const PHOTO_REFERENCES: PhotoReference[] = [
  {
    title: "Stadion Manahan",
    src: "/images/manahan-stadium.webp",
    sourceLabel: "kompas.com",
    sourceUrl:
      "https://regional.kompas.com/read/2022/06/10/075835178/laga-perdana-piala-presiden-di-stadion-manahan-dengan-penonton-15000",
  },
  {
    title: "Seni Pertunjukan & Karawitan",
    src: "/images/karawitan.webp",
    sourceLabel: "radarsolo.jawapos.com",
    sourceUrl:
      "https://radarsolo.jawapos.com/pendidikan/2401120024/resital-karawitan-fsp-isi-surakarta-sukses-pukau-audiens-buktikan-kualitas-selama-tempuh-kuliah",
  },
  {
    title: "Kampung Batik Laweyan",
    src: "/images/membatik.webp",
    sourceLabel: "radarsolo.jawapos.com",
    sourceUrl:
      "https://radarsolo.jawapos.com/pendidikan/2401120024/resital-karawitan-fsp-isi-surakarta-sukses-pukau-audiens-buktikan-kualitas-selama-tempuh-kuliah",
  },
  {
    title: "Masjid Raya Sheikh Zayed",
    src: "/images/masjid-zayed.webp",
    sourceLabel: "casaindonesia.com",
    sourceUrl:
      "https://casaindonesia.com/article/read/3/2023/6033/mirip-kayak-yang-di-abu-dhabi-masjid-raya-sheikh-zayed-solo",
  },
  {
    title: "Benteng Vastenburg",
    src: "/images/benteng.webp",
    sourceLabel: "id.wikipedia.org",
    sourceUrl: "https://id.wikipedia.org/wiki/Benteng_Vastenburg",
  },
  {
    title: "Museum Radya Pustaka",
    src: "/images/museum-radya-pustaka.webp",
    sourceLabel: "regional.kompas.com",
    sourceUrl:
      "https://regional.kompas.com/read/2022/09/01/192548878/mengunjungi-museum-radya-pustaka-solo-museum-tertua-di-indonesia-berusia",
  },
  {
    title: "Taman Balekambang",
    src: "/images/taman-balekambang.webp",
    sourceLabel: "traveloka.com",
    sourceUrl:
      "https://www.traveloka.com/id-id/explore/destination/taman-balekambang-solo-lokasi-fasilitas-harga-tiket-gt/512773?utm_id=YAYGNHV0",
  },
  {
    title: "Taman Cerdas Jebres",
    src: "/images/taman-cerdas.webp",
    sourceLabel: "kec-jebres.surakarta.go.id",
    sourceUrl:
      "https://kec-jebres.surakarta.go.id/Berita/detail/1c9ac0159c94d8d0cbed156c973445af2da",
  },
  {
    title: "Taman Tirtonadi",
    src: "/images/tirtonadi.webp",
    sourceLabel: "nagantour.com",
    sourceUrl: "https://nagantour.com/bendungan-karet-tirtonadi/",
  },
  {
    title: "Solo Techno Park",
    src: "/images/solo-technopark.webp",
    sourceLabel: "detik.com",
    sourceUrl:
      "https://www.detik.com/jateng/bisnis/d-7012137/menelusuri-sejarah-perkembangan-solo-technopark",
  },
  {
    title: "Pura Mangkunegaran",
    src: "/images/pura-mangkunegaran.webp",
    sourceLabel: "solotourismpromotionboard.org",
    sourceUrl: "https://solotourismpromotionboard.org/blogs/pura-mangkunegaran/644/",
  },
  {
    title: "Masjid Agung Solo",
    src: "/images/masjid-agung-solo.webp",
    sourceLabel: "suaramasjid.com",
    sourceUrl: "https://suaramasjid.com/review-masjid-agung-solo-balutan-khas-keraton-surakarta/",
  },
  {
    title: "Tahir Solo Museum",
    src: "/images/tahir-museum.webp",
    sourceLabel: "nasional.kontan.co.id",
    sourceUrl:
      "https://nasional.kontan.co.id/news/perkuat-ikon-kota-budaya-tahir-solo-museum-jadi-magnet-wisata-baru",
  },
  {
    title: "Kawasan Kauman",
    src: "/images/kauman.webp",
    sourceLabel: "id.wikipedia.org",
    sourceUrl: "https://id.wikipedia.org/wiki/Berkas:Kampung_Batik_Kauman_1.jpg",
  },
  {
    title: "Batik Klasik Solo",
    src: "/images/batik-laweyan.webp",
    sourceLabel: "indonesiakaya.com",
    sourceUrl:
      "https://indonesiakaya.com/wp-content/uploads/2020/10/kampung_batik_laweyan_1200.jpg",
  },
  {
    title: "Keraton Kasunanan Surakarta (Hero)",
    src: "/images/keraton-surakarta.png",
    sourceLabel: "traveloka.com",
    sourceUrl:
      "https://www.traveloka.com/id-id/explore/destination/keraton-surakarta-hadiningrat-acc/422855?utm_id=YAYGNHV0",
  },
  {
    title: "Keraton Kasunanan Surakarta (Peta & Udara)",
    src: "/images/keraton-2.webp",
    sourceLabel: "shutterstock.com",
    sourceUrl: "https://www.shutterstock.com/shutterstock/videos/1104178657/thumb/1.jpg?ip=x480",
  },
  {
    title: "Taman Sriwedari",
    src: "/images/taman-sriwedari.webp",
    sourceLabel: "id.wikipedia.org",
    sourceUrl: "https://id.wikipedia.org/wiki/Taman_Sriwedari",
  },
];

const TECH_ATTRIBUTIONS: LibraryAttribution[] = [
  {
    category: "Peta & Basemap",
    title: "OpenStreetMap, Leaflet & React-Leaflet",
    detail:
      "Tile basemap standar OpenStreetMap dengan lisensi ODbL, dirender melalui Leaflet 1.9.4 dan React-Leaflet 5.0.0.",
    url: "https://www.openstreetmap.org/copyright",
    linkLabel: "openstreetmap.org/copyright",
  },
  {
    category: "Ornamen & Ikon",
    title: "SVG Kustom Jawa & Lucide React",
    detail:
      "Ilustrasi Gunungan, Gerbang Keraton, dan motif batik Kawung dibuat khusus sebagai SVG inline; ikon antarmuka menggunakan Lucide React.",
    url: "https://lucide.dev",
    linkLabel: "lucide.dev",
  },
  {
    category: "Tipografi",
    title: "Google Fonts Editorial Pairings",
    detail:
      "Playfair Display, Cormorant Garamond, Plus Jakarta Sans, dan DM Sans untuk hierarki tajuk, kutipan literer, dan teks antarmuka.",
    url: "https://fonts.google.com",
    linkLabel: "fonts.google.com",
  },
  {
    category: "Framework & Animasi",
    title: "TanStack Start, Tailwind CSS v4 & GSAP",
    detail:
      "Routing dan SSR oleh TanStack Start (Nitro Vercel), styling di src/styles.css, serta animasi linimasa dengan GSAP.",
    url: "https://tanstack.com/start",
    linkLabel: "tanstack.com/start",
  },
];

function ReferensiPage() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("svara:skip-gate", "1");
    }
  }, []);

  return (
    <div className="ref-page">
      <header className="ref-header">
        <div className="ref-shell">
          <Button variant="cultural" className="ref-back-btn" asChild>
            <Link
              to="/"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.sessionStorage.setItem("svara:skip-gate", "1");
                }
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          </Button>
          <p className="eyebrow">ARSIP DOKUMENTASI &amp; ATRIBUSI</p>
          <h1 className="ref-title">
            Referensi &amp; <em>Sumber Aset.</em>
          </h1>
          <p className="ref-intro">
            Catatan sumber sejarah, atribusi foto destinasi Surakarta, data peta, serta pustaka yang
            menopang pengalaman editorial SVARA SOLO.
          </p>
        </div>
      </header>

      <main className="ref-main">
        <div className="ref-shell">
          <section className="ref-section" aria-labelledby="ref-timeline-heading">
            <div className="ref-section-head">
              <BookOpen size={18} className="text-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="eyebrow">BAGIAN 1</p>
                <h2 id="ref-timeline-heading">Referensi Linimasa Sejarah</h2>
              </div>
            </div>

            <div className="ref-timeline-grid">
              {TIMELINE_REFERENCES.map((item) => (
                <article key={item.year} className="ref-card">
                  <span className="ref-year-badge">{item.year}</span>
                  <h3 className="ref-card-title">{item.title}</h3>
                  <p className="ref-card-source">{item.sourceLabel}</p>
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-ext-link"
                    >
                      <span>Buka sumber artikel</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="ref-local-note">Kurasi internal SVARA SOLO</span>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="ref-section" aria-labelledby="ref-photos-heading">
            <div className="ref-section-head">
              <Layers size={18} className="text-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="eyebrow">BAGIAN 2</p>
                <h2 id="ref-photos-heading">Sumber Foto Destinasi</h2>
              </div>
            </div>

            <p className="ref-photo-note">
              Catatan: Beberapa foto destinasi telah melalui penyesuaian warna, pencahayaan, dan
              tone visual agar menyatu harmonis dengan estetika desain SVARA SOLO.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {PHOTO_REFERENCES.map((photo) => (
                <article key={photo.src} className="ref-photo-card">
                  <div className="ref-photo-frame">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="ref-photo-body">
                    <h3 className="ref-photo-title">{photo.title}</h3>
                    <p className="ref-photo-label">{photo.sourceLabel}</p>
                    {photo.sourceUrl ? (
                      <a
                        href={photo.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-ext-link"
                      >
                        <span>Lihat sumber</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="ref-photo-fallback">Tautan sumber menyusul</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="ref-section" aria-labelledby="ref-tech-heading">
            <div className="ref-section-head">
              <Compass size={18} className="text-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="eyebrow">BAGIAN 3</p>
                <h2 id="ref-tech-heading">Sumber Peta, Ornamen &amp; Pustaka</h2>
              </div>
            </div>

            <div className="ref-tech-grid">
              {TECH_ATTRIBUTIONS.map((attr) => (
                <article key={attr.title} className="ref-card">
                  <span className="ref-year-badge">{attr.category}</span>
                  <h3 className="ref-card-title">{attr.title}</h3>
                  <p className="ref-card-detail">{attr.detail}</p>
                  {attr.url && (
                    <a
                      href={attr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-ext-link"
                    >
                      <span>{attr.linkLabel ?? attr.url}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

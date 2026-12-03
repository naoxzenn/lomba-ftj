import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Gate } from "@/components/heritage/gate";
import { Collection, HeritageDetail } from "@/components/heritage/collection";
import { HistoryCinematicSection } from "@/components/heritage/history-section";
import { KeratonAerialSection } from "@/components/heritage/keraton-aerial";
import { TanyaSvaraWidget } from "@/components/chat/tanya-svara-widget";
import { heritageItems, images, type HeritageItem } from "@/lib/heritage";
import { prefersReducedMotion } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SVARA SOLO — Jejak Agung & Eksotis Solo" },
      {
        name: "description",
        content:
          "Menyusuri budaya, situs bersejarah, dan pesona tersembunyi di jantung Surakarta. Jelajahi keraton, batik, dan seni bersama SVARA SOLO.",
      },
      { property: "og:title", content: "SVARA SOLO — Jejak Agung & Eksotis Solo" },
      {
        property: "og:description",
        content:
          "Sebuah eksplorasi budaya Surakarta: dari keagungan keraton hingga cerita para perajin dan bunyi gamelan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Gunungan({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 300" fill="none" aria-hidden="true">
      <path
        d="M100 8C82 56 23 113 20 200C18 237 53 258 100 276C147 258 182 237 180 200C177 113 118 56 100 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M100 33C82 79 40 126 38 195C37 226 58 246 100 261C142 246 163 226 162 195C160 126 118 79 100 33ZM100 67V277M63 237V190Q100 149 137 190V237M74 237V197Q100 170 126 197V237M35 215H165M57 132Q100 166 143 132M67 113Q100 138 133 113M77 91Q100 109 123 91M48 159Q63 143 76 162M124 162Q137 143 152 159M46 181Q61 161 75 181M125 181Q139 161 154 181"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M100 276V295M90 295H110" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Destinasi Warisan", href: "#warisan" },
  { label: "Linimasa Sejarah", href: "#sejarah" },
  { label: "Peta Budaya", href: "#jelajah" },
];

function Index() {
  const [entered, setEntered] = useState(false);
  const [skipGate, setSkipGate] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#beranda");
  const [selected, setSelected] = useState<HeritageItem | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const reveal = useCallback(() => setEntered(true), []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.sessionStorage.getItem("svara:skip-gate") === "1") {
      setSkipGate(true);
      setEntered(true);
      const clearTimer = window.setTimeout(() => {
        window.sessionStorage.removeItem("svara:skip-gate");
      }, 0);
      return () => window.clearTimeout(clearTimer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (!entered) return;
    const sectionIds = ["beranda", "warisan", "sejarah", "jelajah"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [entered]);

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setMobileOpen(false);
    setActive(href);
    const targetId = href.replace(/^#/, "");
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", href);
    }
  }
  function select(id: string) {
    const item = heritageItems.find((item) => item.id === id);
    if (item) setSelected(item);
  }
  return (
    <>
      <Gate onReveal={reveal} skip={skipGate} />
      <main
        id="mainLanding"
        className={`landing ${entered ? "landing-visible" : ""}`}
        inert={!entered}
      >
        <nav className="navbar" aria-label="Navigasi utama">
          <a
            href="#beranda"
            className="brand"
            aria-label="SVARA SOLO — Beranda"
            onClick={(event) => handleNavClick(event, "#beranda")}
          >
            <Gunungan className="brand-emblem" />
            <span>SVARA SOLO</span>
          </a>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? "active" : ""}
                aria-current={active === link.href ? "page" : undefined}
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="nav-tanya-btn"
              onClick={() => {
                setMobileOpen(false);
                setChatOpen(true);
              }}
              aria-label="Buka Tanya Svāra"
            >
              Tanya Svāra
            </button>
            <Button variant="gold" className="nav-cta" asChild>
              <a href="#jelajah" onClick={(event) => handleNavClick(event, "#jelajah")}>
                Mulai Menjelajah
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              variant="cultural"
              className="mobile-menu-button"
              size="icon"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
        {mobileOpen && (
          <div className="mobile-nav" role="navigation" aria-label="Navigasi seluler">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? "active" : ""}
                aria-current={active === link.href ? "page" : undefined}
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <section className="hero scroll-mt-0" id="beranda">
          <img
            src={images.palace}
            alt="Ilustrasi suasana istana Jawa di Surakarta saat cahaya senja"
            className="hero-photo"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <Gunungan className="hero-gunungan" />
            <p className="eyebrow">WARISAN & EKSOTISME SURAKARTA</p>
            <h1>
              JEJAK AGUNG &<br />
              <em>EKSOTIS SOLO</em>
            </h1>
            <p className="hero-subtitle">
              Menyusuri budaya, situs bersejarah, dan pesona tersembunyi di jantung Surakarta.
            </p>
            <div className="hero-scroll-cue" aria-hidden="true">
              <span>Telusuri ke Bawah</span>
              <span className="hero-scroll-arrow">
                <ArrowDown size={15} />
              </span>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-location">
              <MapPin size={16} />
              <span>
                SURAKARTA, JAWA TENGAH
                <br />
                INDONESIA
              </span>
            </div>
            <span className="hero-coordinate">
              7°34′ S · 110°49′ E<br />
              THE SPIRIT OF JAVA
            </span>
          </div>
        </section>
        <KeratonAerialSection />
        <section className="editorial scroll-mt-24" id="warisan">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"></p>
                <h2>
                  Keagungan yang <em>hidup.</em>
                </h2>
              </div>
              <p>
                Bukan sekadar tempat. Bukan sekadar masa lalu.
                <br />
                Inilah warisan yang terus bernapas di Solo.
              </p>
            </div>
            <div className="bento-grid">
              <Button
                variant="cultural"
                className="bento-card bento-card-main"
                onClick={() => select("keraton")}
                aria-label="Lihat Keraton Kasunanan"
              >
                <img src={images.palace} alt="Ilustrasi arsitektur keraton Jawa" loading="lazy" />
                <div className="bento-caption">
                  <div>
                    <h3>Keraton Kasunanan</h3>
                    <p>Di jantung kota, keagungan tetap bertahta.</p>
                  </div>
                  <ArrowUpRight className="bento-arrow" />
                </div>
              </Button>
              <Button
                variant="cultural"
                className="bento-card"
                onClick={() => select("laweyan")}
                aria-label="Lihat Kampung Batik Laweyan"
              >
                <img
                  src={images.batik}
                  alt="Perajin membatik motif klasik dengan canting"
                  loading="lazy"
                />
                <div className="bento-caption">
                  <div>
                    <h3>Kampung Batik Laweyan</h3>
                    <p>Kisah yang ditulis dengan canting.</p>
                  </div>
                  <ArrowUpRight className="bento-arrow" />
                </div>
              </Button>
              <Button
                variant="cultural"
                className="bento-card"
                onClick={() => select("seni")}
                aria-label="Lihat Seni Pertunjukan"
              >
                <img
                  src={images.dancer}
                  alt="Ilustrasi penari tradisional Jawa dengan gamelan"
                  loading="lazy"
                />
                <div className="bento-caption">
                  <div>
                    <h3>Seni Pertunjukan</h3>
                    <p>Rasa, gerak, dan bunyi yang menyatu.</p>
                  </div>
                  <ArrowUpRight className="bento-arrow" />
                </div>
              </Button>
            </div>
            <div className="editorial-footnote">
              <span>Warisan yang dijaga. Cerita yang diteruskan.</span>
              <a href="#jelajah">
                Lihat seluruh destinasi
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>
        <HistoryCinematicSection />
        <Collection />
        <section className="closing-section">
          <p className="eyebrow">SOLO MENUNGGU ANDA</p>
          <h2>
            Datang. Rasakan. <em>Kenang.</em>
          </h2>
          <p>Ada cerita yang hanya bisa dipahami ketika Anda berada di sana.</p>
          <Button variant="gold" asChild>
            <a href="#jelajah">
              Mulai perjalanan Anda
              <ArrowUpRight />
            </a>
          </Button>
        </section>
        <footer className="footer">
          <a href="#beranda" className="brand">
            <Gunungan className="brand-emblem" />
            SVARA SOLO
          </a>
          <p>© 2026 SVARA SOLO · Sebuah apresiasi untuk budaya Surakarta.</p>
          <div className="footer-actions">
            <Link to="/referensi" className="footer-link footer-ref-link">
              <span>Referensi &amp; Sumber Aset</span>
              <ArrowUpRight size={14} className="footer-ref-arrow" aria-hidden="true" />
            </Link>
            <a href="#beranda" className="footer-link footer-top-link">
              Kembali ke atas
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </footer>
        <HeritageDetail item={selected} onClose={() => setSelected(null)} />
      </main>
      <TanyaSvaraWidget
        entered={entered}
        onSelectHeritage={select}
        open={chatOpen}
        onOpenChange={setChatOpen}
      />
    </>
  );
}

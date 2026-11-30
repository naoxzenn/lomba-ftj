import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Landmark,
  MapPin,
  MessageCircle,
  Sparkles,
  Trees,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  CATEGORIES,
  filterHeritage,
  type Category,
  type HeritageCategory,
  type HeritageItem,
} from "@/lib/heritage";

const SurakartaMap = lazy(() => import("./surakarta-map"));

function getCategoryIcon(category: HeritageCategory) {
  switch (category) {
    case "Situs Bersejarah":
      return <Landmark size={18} />;
    case "Eksotis & Budaya":
      return <Sparkles size={18} />;
    case "Ikon Kota & Edukasi":
      return <Building2 size={18} />;
    case "Ruang Terbuka Hijau":
      return <Trees size={18} />;
  }
}

const DESTINATION_IMAGE_MAP: Record<string, string> = {
  keraton: "/image/keraton-2.webp",
  mangkunegaran: "/image/pura%20mangkunegaran.webp",
  vastenburg: "/image/benteng.webp",
  museum: "/image/museum%20radya%20pustaka.webp",
  laweyan: "/image/solo-batik.webp",
  kauman: "/image/kauman.webp",
  batik: "/image/batik%20kauman.webp",
  seni: "/image/solo-dancer.webp",
  "sheikh-zayed": "/image/masjid%20zayed.webp",
  manahan: "/image/manahan%20stadium.webp",
  "tahir-museum": "/image/tahir%20museum.webp",
  "techno-park": "/image/solo%20technopark.webp",
  balekambang: "/image/taman%20balekambang.webp",
  sriwedari: "/image/taman%20sriwedari.webp",
  "cerdas-jebres": "/image/taman%20cerdas.webp",
  tirtonadi: "/image/tirtonadi.webp",
};

function getDestinationImage(item: HeritageItem): string {
  const mapped = DESTINATION_IMAGE_MAP[item.id];
  if (mapped) {
    return mapped;
  }
  if (item.image) {
    return item.image.replace("/images/", "/image/");
  }
  if (item.category === "Situs Bersejarah") {
    return "/image/solo-palace.webp";
  }
  if (item.category === "Eksotis & Budaya") {
    return "/image/solo-batik.webp";
  }
  if (item.category === "Ruang Terbuka Hijau") {
    return "/image/taman%20balekambang.webp";
  }
  return "/image/solo-dancer.webp";
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function DestinationRailCard({
  item,
  isSelected,
  onSelect,
}: {
  item: HeritageItem;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const rafId = useRef<number>(0);
  const [imgSrc, setImgSrc] = useState(() => getDestinationImage(item));

  useEffect(() => {
    setImgSrc(getDestinationImage(item));
  }, [item]);

  useEffect(() => {
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    const card = cardRef.current;
    if (!card) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rx = ((py - 0.5) * -7).toFixed(2);
      const ry = ((px - 0.5) * 7).toFixed(2);
      const tx = ((px - 0.5) * -10).toFixed(2);
      const ty = ((py - 0.5) * -10).toFixed(2);
      const reduced = prefersReducedMotion();

      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      card.style.setProperty("--rx", reduced ? "0deg" : `${rx}deg`);
      card.style.setProperty("--ry", reduced ? "0deg" : `${ry}deg`);
      card.style.setProperty("--img-tx", reduced ? "0px" : `${tx}px`);
      card.style.setProperty("--img-ty", reduced ? "0px" : `${ty}px`);
      card.style.setProperty("--spotlight-opacity", "1");
      card.style.setProperty("--glow-opacity", "1");
      card.style.setProperty("--img-scale", reduced ? "1" : "1.06");
    });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    const card = cardRef.current;
    if (!card) return;
    const reduced = prefersReducedMotion();
    card.style.setProperty("--spotlight-opacity", "1");
    card.style.setProperty("--glow-opacity", "1");
    card.style.setProperty("--img-scale", reduced ? "1" : "1.06");
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    if (rafId.current) cancelAnimationFrame(rafId.current);
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--img-tx", "0px");
    card.style.setProperty("--img-ty", "0px");
    card.style.setProperty("--spotlight-opacity", "0");
    card.style.setProperty("--glow-opacity", "0");
    card.style.setProperty("--img-scale", "1");
  };

  return (
    <Button
      ref={cardRef}
      variant="cultural"
      role="option"
      aria-selected={isSelected}
      className={`svara-rail-card${isSelected ? " is-active" : ""}`}
      onClick={onSelect}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div className="svara-rail-card-spotlight" aria-hidden="true">
        <img
          src={imgSrc}
          alt=""
          className="svara-rail-card-img"
          loading="lazy"
          onError={() => setImgSrc("/image/solo-palace.webp")}
        />
        <div className="svara-rail-card-overlay" />
      </div>
      <div className="svara-rail-card-glow" aria-hidden="true" />
      <span className="bento-label">{item.category}</span>
      <div className="svara-rail-card-body">
        <div>
          <h3>{item.title}</h3>
          <p>{item.subtitle || item.description}</p>
        </div>
        <ArrowUpRight className="bento-arrow" aria-hidden="true" />
      </div>
    </Button>
  );
}

export function HeritageDetail({
  item,
  onClose,
}: {
  item: HeritageItem | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={item !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="heritage-dialog">
        {item && (
          <>
            {item.image ? (
              <img className="detail-image" src={item.image} alt={item.name} />
            ) : (
              <div className="detail-emblem">
                <Landmark size={64} />
                <span>{item.year}</span>
              </div>
            )}
            <div className="detail-body">
              <div className="flex items-center gap-2">
                <p className="eyebrow">{item.tag}</p>
                <span className="text-xs text-primary/70">· {item.category}</span>
              </div>
              <DialogTitle className="detail-title">{item.name}</DialogTitle>
              {item.subtitle && (
                <p className="text-xs italic text-muted-foreground -mt-1">{item.subtitle}</p>
              )}
              <div className="detail-meta">
                <span>
                  <MapPin size={14} />
                  {item.location} ({item.district})
                </span>
                <span>{item.year}</span>
              </div>
              {item.openingHours && (
                <div className="flex items-start gap-1.5 text-xs text-muted-foreground/90 my-1 bg-primary/5 p-2 rounded border border-primary/10">
                  <Clock size={14} className="shrink-0 mt-0.5 text-primary" />
                  <span>{item.openingHours}</span>
                </div>
              )}
              <DialogDescription className="detail-description">{item.details}</DialogDescription>
              <Button variant="gold" asChild>
                <a href={item.mapUrl} target="_blank" rel="noopener noreferrer">
                  Lihat peta lokasi
                  <ArrowUpRight />
                </a>
              </Button>
              {item.image && (
                <p className="illustration-note">Visual ilustratif untuk eksplorasi budaya.</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function Collection() {
  const [category, setCategory] = useState<Category>("Semua");
  const items = filterHeritage(category);
  const [inspected, setInspected] = useState<HeritageItem | null>(items[0] ?? null);
  const [detailItem, setDetailItem] = useState<HeritageItem | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [tileError, setTileError] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  function handleCategoryChange(nextCategory: Category) {
    setCategory(nextCategory);
    const nextItems = filterHeritage(nextCategory);
    if (!inspected || !nextItems.some((item) => item.id === inspected.id)) {
      setInspected(nextItems[0] ?? null);
    }
    if (railRef.current) {
      railRef.current.scrollTo({
        left: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }

  function scrollRail(direction: "left" | "right") {
    if (!railRef.current) return;
    const step = Math.max(320, Math.round(railRef.current.clientWidth * 0.72));
    const delta = direction === "left" ? -step : step;
    railRef.current.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  function handleAskSvara(item: HeritageItem) {
    window.dispatchEvent(
      new CustomEvent("svara:ask-place", {
        detail: {
          id: item.id,
          name: item.name,
          prompt: `Ceritakan sejarah dan informasi kunjungan terbaru untuk ${item.title} di ${item.district}, Surakarta.`,
        },
      }),
    );
  }

  return (
    <section id="jelajah" className="collection-section section-wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TEMUKAN CERITA ANDA</p>
          <h2>
            Jelajah <em>Surakarta.</em>
          </h2>
        </div>
        <p>
          Dari jejak kerajaan, lorong para perajin, hingga oase hijau kota.
          <br />
          Setiap sudut punya kisah untuk dibawa pulang.
        </p>
      </div>
      <div className="collection-toolbar">
        <div className="category-filters" aria-label="Kategori tempat">
          {CATEGORIES.map((filter) => (
            <Button
              key={filter}
              variant="filter"
              aria-pressed={filter === category}
              onClick={() => handleCategoryChange(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
        <span className="collection-count">
          {String(items.length).padStart(2, "0")} PILIHAN CERITA
        </span>
      </div>

      <div className="svara-map-layout">
        <div className="svara-map-stage">
          <div className="svara-map-canvas-wrap">
            {tileError ? (
              <div
                className="svara-map-fallback"
                role="region"
                aria-label="Daftar lokasi Surakarta"
              >
                <p className="svara-fallback-notice">
                  Peta ubin tidak dapat dimuat saat ini. Gunakan daftar lokasi di bawah untuk
                  menjelajahi Surakarta.
                </p>
                <div className="svara-fallback-list">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`svara-fallback-item ${inspected?.id === item.id ? "is-active" : ""}`}
                      onClick={() => setInspected(item)}
                      aria-pressed={inspected?.id === item.id}
                    >
                      <span className="svara-fallback-meta">
                        <strong>{item.title}</strong>
                        <span>
                          {item.category} · {item.district}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : isMounted ? (
              <Suspense
                fallback={
                  <div className="svara-map-loading" role="status">
                    Memuat peta interaktif Surakarta...
                  </div>
                }
              >
                <SurakartaMap
                  items={items}
                  selected={inspected}
                  onSelect={(item) => setInspected(item)}
                  onTileError={() => setTileError(true)}
                />
              </Suspense>
            ) : (
              <div className="svara-map-loading" role="status">
                Menyiapkan peta interaktif Surakarta...
              </div>
            )}
            {!tileError && <div className="svara-map-vignette" aria-hidden="true" />}
          </div>
        </div>

        <aside className="svara-inspector-panel" aria-label="Detail lokasi terpilih">
          {inspected ? (
            <>
              <div className="svara-inspector-header">
                <span className="svara-inspector-number">{inspected.number}</span>
                <span className="svara-inspector-category">
                  {getCategoryIcon(inspected.category)}
                  <span>{inspected.category}</span>
                </span>
              </div>

              <h3 className="svara-inspector-title">{inspected.title}</h3>
              {inspected.subtitle && (
                <p className="svara-inspector-subtitle">{inspected.subtitle}</p>
              )}

              <div className="svara-inspector-meta">
                <div className="svara-meta-row">
                  <MapPin size={15} className="svara-meta-icon" aria-hidden="true" />
                  <div>
                    <span className="svara-meta-district">{inspected.district}</span>
                    <p className="svara-meta-address">{inspected.address}</p>
                  </div>
                </div>
                <div className="svara-meta-row">
                  <Clock size={15} className="svara-meta-icon" aria-hidden="true" />
                  <p className="svara-meta-hours">{inspected.openingHours}</p>
                </div>
              </div>

              <p className="svara-inspector-story">{inspected.story}</p>

              {inspected.image ? (
                <div className="svara-inspector-preview">
                  <img
                    className="svara-inspector-preview-img"
                    src={inspected.image}
                    alt={inspected.title}
                    loading="lazy"
                  />
                  <span className="svara-inspector-preview-caption">{inspected.tag}</span>
                </div>
              ) : (
                <div className="svara-inspector-preview-fallback" aria-hidden="true">
                  <div className="svara-preview-fallback-badge">
                    {getCategoryIcon(inspected.category)}
                    <span>{inspected.year}</span>
                  </div>
                  <span className="svara-preview-fallback-tag">{inspected.tag}</span>
                </div>
              )}

              <div className="svara-inspector-actions">
                <Button variant="gold" onClick={() => setDetailItem(inspected)}>
                  Lihat Detail
                  <ArrowUpRight />
                </Button>
                <Button variant="cultural" asChild>
                  <a href={inspected.mapUrl} target="_blank" rel="noopener noreferrer">
                    Google Maps
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="cultural" onClick={() => handleAskSvara(inspected)}>
                  <MessageCircle size={15} />
                  Tanya Svāra
                </Button>
              </div>
            </>
          ) : (
            <div className="svara-inspector-empty">
              <MapPin size={28} aria-hidden="true" />
              <p>Pilih penanda di peta atau kartu lokasi untuk melihat kisah dan detail tempat.</p>
            </div>
          )}
        </aside>
      </div>

      <div className="svara-rail-wrap" role="region" aria-label="Daftar lokasi Surakarta">
        <button
          type="button"
          className="svara-rail-nav"
          aria-label="Geser daftar lokasi ke kiri"
          onClick={() => scrollRail("left")}
        >
          <ChevronLeft size={18} />
        </button>

        <div ref={railRef} className="svara-card-rail" role="listbox" aria-label="Pilih destinasi">
          {items.map((item) => (
            <DestinationRailCard
              key={item.id}
              item={item}
              isSelected={inspected?.id === item.id}
              onSelect={() => setInspected(item)}
            />
          ))}
        </div>

        <button
          type="button"
          className="svara-rail-nav"
          aria-label="Geser daftar lokasi ke kanan"
          onClick={() => scrollRail("right")}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <p className="svara-map-credit">
        Data peta:{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
          &copy; OpenStreetMap contributors
        </a>
      </p>

      <HeritageDetail item={detailItem} onClose={() => setDetailItem(null)} />
    </section>
  );
}

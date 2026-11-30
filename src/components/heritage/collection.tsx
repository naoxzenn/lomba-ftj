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

function KawungMotif({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <ellipse cx="12" cy="7.5" rx="3.5" ry="4.5" />
      <ellipse cx="12" cy="16.5" rx="3.5" ry="4.5" />
      <ellipse cx="7.5" cy="12" rx="4.5" ry="3.5" />
      <ellipse cx="16.5" cy="12" rx="4.5" ry="3.5" />
    </svg>
  );
}

function getCategoryIcon(category: HeritageCategory) {
  switch (category) {
    case "Situs Bersejarah":
      return <Landmark size={18} />;
    case "Eksotis & Budaya":
      return <KawungMotif size={18} />;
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
  const [imgSrc, setImgSrc] = useState(() => getDestinationImage(item));

  useEffect(() => {
    setImgSrc(getDestinationImage(item));
  }, [item]);

  return (
    <Button
      variant="cultural"
      role="option"
      aria-selected={isSelected}
      className={`svara-rail-card${isSelected ? " is-active" : ""}`}
      onClick={onSelect}
    >
      <div className="svara-rail-card-media" aria-hidden="true">
        <img
          src={imgSrc}
          alt=""
          className="svara-rail-card-img"
          loading="lazy"
          onError={() => setImgSrc("/image/solo-palace.webp")}
        />
        <div className="svara-rail-card-scrim" />
      </div>
      <div className="svara-rail-card-body">
        <div className="svara-rail-card-copy">
          <h3 className="svara-card-strip-title">{item.title}</h3>
          <div className="svara-card-strip-district">
            <MapPin size={12} className="shrink-0 text-primary" aria-hidden="true" />
            <span>{item.district}</span>
          </div>
        </div>
        <ArrowUpRight className="bento-arrow shrink-0" aria-hidden="true" />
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
    <section
      id="jelajah"
      className="collection-section lg:h-[100dvh] lg:max-h-[100dvh] lg:overflow-hidden flex flex-col justify-between py-4 lg:py-5"
    >
      <div className="section-wrap collection-inner h-full flex flex-col justify-between min-h-0 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-heading collection-header shrink-0">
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
        <div className="collection-toolbar shrink-0">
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
        </div>

        <div className="svara-map-layout flex-1 min-h-0">
          <div className="svara-map-stage h-full min-h-0 flex flex-col">
            <div className="svara-map-canvas-wrap h-full min-h-0 flex-1">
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

          <aside
            className="svara-inspector-panel h-full min-h-0 flex flex-col"
            aria-label="Detail lokasi terpilih"
          >
            {inspected ? (
              <>
                <div className="svara-inspector-header shrink-0">
                  <span className="svara-inspector-category">
                    {getCategoryIcon(inspected.category)}
                    <span>{inspected.category}</span>
                  </span>
                </div>

                <div className="svara-inspector-title-area shrink-0">
                  <h3 className="svara-inspector-title">{inspected.title}</h3>
                  {inspected.subtitle && (
                    <p className="svara-inspector-subtitle">{inspected.subtitle}</p>
                  )}
                </div>

                <div className="svara-inspector-scroll-body flex-1 min-h-0 overflow-y-auto">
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
                </div>

                <div className="svara-inspector-banner shrink-0" aria-hidden="true">
                  <div className="svara-inspector-banner-badge">
                    {getCategoryIcon(inspected.category)}
                    <span>{inspected.year}</span>
                  </div>
                  <span className="svara-inspector-banner-tag">{inspected.tag}</span>
                </div>

                <div className="svara-inspector-actions shrink-0">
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
                <p>
                  Pilih penanda di peta atau kartu lokasi untuk melihat kisah dan detail tempat.
                </p>
              </div>
            )}
          </aside>
        </div>

        <div
          className="svara-rail-wrap shrink-0"
          role="region"
          aria-label="Daftar lokasi Surakarta"
        >
          <button
            type="button"
            className="svara-rail-nav"
            aria-label="Geser daftar lokasi ke kiri"
            onClick={() => scrollRail("left")}
          >
            <ChevronLeft size={18} />
          </button>

          <div
            ref={railRef}
            className="svara-card-rail"
            role="listbox"
            aria-label="Pilih destinasi"
          >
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

        <div className="svara-credit-row">
          <span className="text-xs text-muted-foreground/80">Warisan Budaya Surakarta</span>
          <p className="svara-map-credit">
            Data peta:{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
            >
              &copy; OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>

      <HeritageDetail item={detailItem} onClose={() => setDetailItem(null)} />
    </section>
  );
}

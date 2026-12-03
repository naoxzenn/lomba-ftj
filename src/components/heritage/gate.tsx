import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openingTimings } from "@/lib/heritage";
import { prefersReducedMotion } from "@/lib/utils";

function Floral({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="gate-ornament">
      <path d="M0 30C-3 12-27 7-19-6C-10-18-1-5 0 5C1-5 10-18 19-6C27 7 3 12 0 30ZM0 5V-27M0-14C-23-19-21-34-11-31C-4-29 0-20 0-14ZM0-14C23-19 21-34 11-31C4-29 0-20 0-14ZM-2 22C-29 13-40 27-30 32C-20 39-9 23-2 22ZM2 22C29 13 40 27 30 32C20 39 9 23 2 22Z" />
      <circle cy="-34" r="3" />
    </g>
  );
}

export function GateArtwork() {
  return (
    <svg
      className="gate-artwork"
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gateStone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--gate-stone-highlight)" />
          <stop offset=".45" stopColor="var(--gate-stone)" />
          <stop offset="1" stopColor="var(--background)" />
        </linearGradient>
        <linearGradient id="gateDoor" x1="0" x2="1">
          <stop stopColor="var(--maroon)" />
          <stop offset=".5" stopColor="var(--gate-door)" />
          <stop offset="1" stopColor="var(--maroon)" />
        </linearGradient>
        <linearGradient id="gateGold">
          <stop stopColor="var(--gold-muted)" />
          <stop offset=".5" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--gold-muted)" />
        </linearGradient>
        <radialGradient id="seamAura">
          <stop stopColor="var(--ivory)" stopOpacity=".8" />
          <stop offset=".25" stopColor="var(--primary)" stopOpacity=".25" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
        <filter id="seamGlow">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <pattern id="doorPattern" width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M8 0Q16 8 8 16Q0 8 8 0Z"
            fill="none"
            stroke="var(--primary)"
            strokeWidth=".45"
            opacity=".38"
          />
        </pattern>
        <pattern id="batikPattern" width="80" height="80" patternUnits="userSpaceOnUse">
          <path
            d="M40 0Q80 40 40 80Q0 40 40 0ZM0 40Q40 0 80 40Q40 80 0 40Z"
            fill="none"
            stroke="var(--primary)"
            strokeWidth=".6"
          />
          <circle cx="40" cy="40" r="5" fill="none" stroke="var(--primary)" />
        </pattern>
      </defs>
      <rect x="60" y="70" width="880" height="380" fill="url(#batikPattern)" opacity=".09" />
      <g className="gate-rays">
        <path d="M500 20L148 435M500 55L215 435M500 20L852 435M500 55L785 435M500 20V440" />
        <path d="M426 71L228 370M574 71L772 370" />
      </g>
      <g fill="url(#gateStone)" stroke="url(#gateGold)" strokeWidth="1">
        <path d="M180 402H820V471H180Z" />
        <path d="M160 470H840V490H160Z" />
        <path d="M172 450H828V470H172Z" />
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? "translate(1000 0) scale(-1 1)" : undefined}>
            <path d="M179 362H336V446H179Z" />
            <path d="M174 357H342V369H174Z" />
            <path d="M188 376H315V432H188Z" />
            <path d="M211 388H290L299 398V415L290 424H211L202 415V398Z" />
            <path d="M160 351H189V450H160Z" />
            <path d="M150 338H199V351H150Z" />
            <path d="M145 327H204V338H145Z" />
            <path d="M154 319H195V327H154Z" />
            <path d="M160 309H189V319H160Z" />
            <path d="M164 300H185V309H164Z" />
            <path d="M169 290H180V300H169Z" />
            <path d="M174 279L180 290H168Z" />
            <path d="M275 435V341H306V291H333V245H355V204H375V163H391V123H408V86H425V49L437 28V435Z" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const x = 268 + i * 23;
              const y = 342 - i * 41;
              return (
                <g key={i}>
                  <path d={`M${x} ${y}h${164 - i * 23}v12H${x}Z`} />
                  <path d={`M${x + 4} ${y - 4}c-14-8-12-23-4-24c9-1 11 11 9 15c7-6 13-3 13 3v10`} />
                  <path d={`M${x + 7} ${y + 15}h${150 - i * 23}`} strokeOpacity=".45" />
                </g>
              );
            })}
            <path d="M302 351H350V433H302Z" />
            <path d="M348 286H410V433H348Z" />
            <path d="M319 437H424V450H319Z" />
            <path d="M302 451H433V470H302Z" />
            <path d="M364 280V418M378 280V418" strokeOpacity=".4" />
            <Floral x={383} y={391} scale={0.7} />
            <Floral x={383} y={338} scale={0.55} />
            <Floral x={383} y={287} scale={0.45} />
          </g>
        ))}
        <path
          d="M424 471V69L500 18L576 69V471H557V169L500 120L443 169V471Z"
          fill="var(--gate-maroon)"
        />
        <path
          d="M424 111L500 47L576 111M424 158L500 93L576 158M424 198L500 132L576 198"
          fill="none"
        />
        <path d="M420 470V228Q461 227 475 209Q500 190 525 209Q539 227 580 228V470Z" />
        <path
          d="M429 467V235Q472 232 485 218Q500 205 515 218Q528 232 571 235V467Z"
          fill="var(--gate-door)"
          strokeWidth="1.5"
        />
        <rect x="435" y="240" width="130" height="223" fill="url(#seamAura)" stroke="none" />
        <g id="gateDoorLeft">
          <path d="M435 460V243Q472 238 491 219H499V460Z" fill="url(#gateDoor)" />
          <path d="M442 452V250Q470 246 492 228V452Z" fill="url(#doorPattern)" />
          <path d="M447 429V269Q472 264 486 250V429Q467 443 447 429Z" fill="var(--gate-door)" />
          <Floral x={467} y={347} scale={0.75} />
          <Floral x={467} y={299} scale={0.38} />
          <circle cx="490" cy="356" r="3" fill="var(--primary)" />
        </g>
        <g id="gateDoorRight">
          <path d="M565 460V243Q528 238 509 219H501V460Z" fill="url(#gateDoor)" />
          <path d="M558 452V250Q530 246 508 228V452Z" fill="url(#doorPattern)" />
          <path d="M553 429V269Q528 264 514 250V429Q533 443 553 429Z" fill="var(--gate-door)" />
          <Floral x={533} y={347} scale={0.75} />
          <Floral x={533} y={299} scale={0.38} />
          <circle cx="510" cy="356" r="3" fill="var(--primary)" />
        </g>
        <path d="M500 215V466" className="gate-seam" filter="url(#seamGlow)" strokeWidth="7" />
        <path d="M500 215V466" className="gate-seam" strokeWidth="1.6" />
        <path d="M410 471H590M400 479H600" />
      </g>
      <ellipse cx="500" cy="482" rx="320" ry="13" fill="url(#seamAura)" />
    </svg>
  );
}

export function Gate({ onReveal, skip = false }: { onReveal: () => void; skip?: boolean }) {
  const [phase, setPhase] = useState<"closed" | "opening" | "revealed" | "done">(
    skip ? "done" : "closed",
  );
  const triggered = useRef(skip);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const touchY = useRef<number | null>(null);
  const open = useCallback(() => {
    if (triggered.current) return;
    triggered.current = true;
    const reduced = prefersReducedMotion();
    setPhase("opening");
    timers.current.push(
      setTimeout(
        () => {
          setPhase("revealed");
          onReveal();
        },
        reduced ? 50 : openingTimings.reveal,
      ),
    );
    timers.current.push(
      setTimeout(() => setPhase("done"), reduced ? 100 : openingTimings.complete),
    );
  }, [onReveal]);
  useEffect(() => {
    if (skip) {
      triggered.current = true;
      setPhase("done");
      document.body.style.overflow = "";
      return undefined;
    }
    const activeTimers = timers.current;
    document.body.style.overflow = "hidden";
    const wheel = (event: WheelEvent) => {
      if (event.deltaY > 12) open();
    };
    const touchStart = (event: TouchEvent) => {
      touchY.current = event.touches[0]?.clientY ?? null;
    };
    const touchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY;
      if (y !== undefined && touchY.current !== null && touchY.current - y > 25) open();
    };
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: true });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      activeTimers.forEach(clearTimeout);
    };
  }, [open, skip]);
  useEffect(() => {
    if (phase === "revealed" || phase === "done") document.body.style.overflow = "";
  }, [phase]);
  if (skip || phase === "done") return null;
  return (
    <>
      <div
        id="gateOverlay"
        className={`gate-overlay gate-${phase}`}
        aria-label="Selamat datang di SVARA SOLO"
      >
        <div className="gate-border" />
        <div className="gate-corner gate-corner-left" />
        <div className="gate-corner gate-corner-right" />
        <span className="gate-edition">SURAKARTA · JAWA TENGAH</span>
        <div id="gateZoomWrapper" className="gate-zoom-wrapper">
          <div className="gate-title-block">
            <p className="eyebrow">SEBUAH EKSPLORASI BUDAYA SURAKARTA</p>
            <h1>SVARA SOLO</h1>
            <p className="gate-subtitle">MENELUSURI WARISAN DAN BUNYI KOTA</p>
            <div className="title-ornament">
              <span />✧<span />
            </div>
          </div>
          <Button
            variant="cultural"
            className="gate-art-button"
            aria-label="Buka gerbang Keraton"
            onClick={open}
            tabIndex={phase === "closed" ? 0 : -1}
          >
            <GateArtwork />
          </Button>
          <div className="gate-mist" />
        </div>
        <div className="gate-actions">
          <Button variant="gate" className="open-gate" onClick={open} disabled={phase !== "closed"}>
            BUKA GERBANG
            <KeyRound size={19} />
          </Button>
          <div className="gate-scroll">
            <span />
            <ArrowDown size={14} />
            <p>KLIK ATAU SCROLL UNTUK MASUK</p>
          </div>
        </div>
        <div className="gate-footer">
          <span>SEBUAH KOTA. SERIBU CERITA.</span>
          <span>EST. 1745</span>
        </div>
      </div>
      <div id="lightBloom" className={`light-bloom bloom-${phase}`} aria-hidden="true" />
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

const CLOUD_PHOTO = "/images/awan-reveal.webp";
const AERIAL_PHOTO = "/images/keraton-2.webp";
const AERIAL_PHOTO_PNG = "/images/keraton-surakarta.png";

function clamp(v: number, lo = 0, hi = 1) {
  return Math.min(hi, Math.max(lo, v));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

interface CloudLayerProps {
  className: string;
  cloudErr: boolean;
  onError: () => void;
  layerRef: React.RefObject<HTMLDivElement | null>;
}

function CloudLayer({ className, cloudErr, onError, layerRef }: CloudLayerProps) {
  return (
    <div className={`aerial-cloud-layer ${className}`} ref={layerRef}>
      {!cloudErr ? (
        <img
          src={CLOUD_PHOTO}
          alt=""
          className="aerial-cloud-layer-img"
          draggable="false"
          onError={onError}
        />
      ) : (
        <div className="aerial-cloud-layer-fallback" />
      )}
    </div>
  );
}

export function KeratonAerialSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const upperLeftRef = useRef<HTMLDivElement | null>(null);
  const upperRightRef = useRef<HTMLDivElement | null>(null);
  const lowerLeftRef = useRef<HTMLDivElement | null>(null);
  const lowerRightRef = useRef<HTMLDivElement | null>(null);
  const midLeftRef = useRef<HTMLDivElement | null>(null);
  const midRightRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLDivElement | null>(null);
  const hookRef = useRef<HTMLDivElement | null>(null);
  const [aerialErr, setAerialErr] = useState(false);
  const [cloudErr, setCloudErr] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const tick = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = clamp(-rect.top / scrollable);

      const partSlow = easeInOutCubic(clamp(raw / 0.88));
      const partMid = easeInOutCubic(clamp(raw / 0.78));
      const partFast = easeOutCubic(clamp(raw / 0.64));
      const ambientFade = 1 - easeOutCubic(clamp(raw / 0.42));
      const midFade = 1 - easeOutCubic(clamp((raw - 0.14) / 0.46));
      const outerFade = 1 - easeOutCubic(clamp((raw - 0.56) / 0.38));
      const promptProgress = easeOutCubic(clamp(raw / 0.3));
      const promptFade = 1 - promptProgress;
      const quoteIn = easeOutCubic(clamp((raw - 0.24) / 0.3));
      const quoteOut = 1 - easeInOutCubic(clamp((raw - 0.85) / 0.15));
      const quoteOpacity = quoteIn * quoteOut;
      const reduced = prefersReducedMotion();
      const cameraEase = easeOutCubic(raw);

      if (ambientRef.current) {
        const s = 1 + partFast * 0.16;
        ambientRef.current.style.transform = `scale(${s.toFixed(4)})`;
        ambientRef.current.style.opacity = ambientFade.toFixed(3);
      }

      if (upperLeftRef.current) {
        const x = -partSlow * 86;
        const y = -partSlow * 34;
        const s = 1 + partSlow * 0.12;
        upperLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        upperLeftRef.current.style.opacity = (outerFade * 0.92).toFixed(3);
      }

      if (upperRightRef.current) {
        const x = partSlow * 88;
        const y = -partSlow * 32;
        const s = 1 + partSlow * 0.12;
        upperRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        upperRightRef.current.style.opacity = (outerFade * 0.92).toFixed(3);
      }

      if (lowerLeftRef.current) {
        const x = -partMid * 94;
        const y = partMid * 32;
        const s = 1 + partMid * 0.16;
        lowerLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        lowerLeftRef.current.style.opacity = (outerFade * 0.94).toFixed(3);
      }

      if (lowerRightRef.current) {
        const x = partMid * 96;
        const y = partMid * 34;
        const s = 1 + partMid * 0.16;
        lowerRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        lowerRightRef.current.style.opacity = (outerFade * 0.94).toFixed(3);
      }

      if (midLeftRef.current) {
        const x = -partFast * 104;
        const y = -partFast * 6;
        const s = 1 + partFast * 0.2;
        midLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        midLeftRef.current.style.opacity = (midFade * 0.82).toFixed(3);
      }

      if (midRightRef.current) {
        const x = partFast * 106;
        const y = partFast * 6;
        const s = 1 + partFast * 0.2;
        midRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${s.toFixed(4)})`;
        midRightRef.current.style.opacity = (midFade * 0.82).toFixed(3);
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = promptFade.toFixed(3);
      }

      if (promptRef.current) {
        const y = reduced ? 0 : -(promptProgress * 46);
        const s = reduced ? 1 : 1 - promptProgress * 0.04;
        const blur = reduced ? 0 : promptProgress * 4;
        promptRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        promptRef.current.style.opacity = promptFade.toFixed(3);
        promptRef.current.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
      }

      if (quoteRef.current) {
        const qy = reduced ? 0 : (1 - quoteIn) * 18;
        quoteRef.current.style.opacity = reduced
          ? (raw >= 0.2 ? 1 : 0).toFixed(3)
          : quoteOpacity.toFixed(3);
        quoteRef.current.style.transform = `translate3d(0, ${qy.toFixed(2)}px, 0)`;
      }

      if (cameraRef.current) {
        const scale = 1.07 - cameraEase * 0.07;
        const ty = (1 - cameraEase) * 12;
        cameraRef.current.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (hookRef.current) {
        hookRef.current.dataset["aerialProgress"] = raw.toFixed(4);
      }
    };

    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleCloudError = () => setCloudErr(true);

  return (
    <section
      id="keratonAerialSection"
      className="keraton-aerial-section"
      aria-label="Penyingkapan Udara Kompleks Keraton Surakarta"
      ref={sectionRef}
    >
      <div className="keraton-aerial-sticky">
        <div className="keraton-aerial-scene" ref={cameraRef}>
          {!aerialErr ? (
            <picture>
              <source srcSet={AERIAL_PHOTO} type="image/webp" />
              <img
                src={AERIAL_PHOTO_PNG}
                alt="Pemandangan udara Kompleks Keraton Kasunanan Surakarta Hadiningrat"
                className="keraton-aerial-photo"
                onError={() => setAerialErr(true)}
              />
            </picture>
          ) : (
            <div className="keraton-aerial-fallback" aria-hidden="true" />
          )}
          <div
            id="keratonAerial3D"
            className="aerial-3d-hook"
            data-aerial-progress="0"
            ref={hookRef}
          />
        </div>

        <div className="aerial-edge-scrim" aria-hidden="true" />

        <div className="aerial-clouds-stage" aria-hidden="true">
          <CloudLayer
            className="aerial-cloud-ambient"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={ambientRef}
          />
          <CloudLayer
            className="aerial-cloud-mid-left"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={midLeftRef}
          />
          <CloudLayer
            className="aerial-cloud-mid-right"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={midRightRef}
          />
          <CloudLayer
            className="aerial-cloud-upper-left"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={upperLeftRef}
          />
          <CloudLayer
            className="aerial-cloud-upper-right"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={upperRightRef}
          />
          <CloudLayer
            className="aerial-cloud-lower-left"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={lowerLeftRef}
          />
          <CloudLayer
            className="aerial-cloud-lower-right"
            cloudErr={cloudErr}
            onError={handleCloudError}
            layerRef={lowerRightRef}
          />
        </div>

        <div className="aerial-cloud-scrim" aria-hidden="true" ref={scrimRef} />

        <div className="aerial-prompt" ref={promptRef}>
          <p className="aerial-prompt-label">SCROLL UNTUK MENYINGKAP WARISAN</p>
        </div>

        <div className="aerial-quote" ref={quoteRef}>
          <blockquote className="aerial-quote-text">
            &ldquo;Di balik tirai awan yang perlahan tersibak, Solo menyimpan waktu yang tak tergesa
            di mana wibawa keraton berbisik lirih tentang asal-usul dan rasa yang pulang.&rdquo;
          </blockquote>
          <span className="aerial-quote-caption">KERATON KASUNANAN SURAKARTA</span>
        </div>
      </div>
    </section>
  );
}

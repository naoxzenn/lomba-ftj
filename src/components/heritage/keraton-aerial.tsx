import { useEffect, useRef, useState } from "react";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

const AERIAL_IMAGE_WEBP = "/images/keraton-2.webp";

function LeftCloudBankFg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-l-fg-base" x1="0%" y1="0%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.99" />
          <stop offset="40%" stopColor="#F8F4EC" stopOpacity="0.98" />
          <stop offset="75%" stopColor="#ECE2D0" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#DDD0BC" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="cloud-l-fg-shade" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#E2D4BE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C8B59B" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="cloud-l-fg-glow" cx="40%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#F8F4EC" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E5D8C2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M 0 0 L 520 0 C 580 80 650 110 630 180 C 720 220 780 300 740 380 C 820 440 850 540 810 630 C 880 700 870 800 800 870 C 740 930 670 970 580 1000 L 0 1000 Z"
        fill="url(#cloud-l-fg-base)"
      />
      <path
        d="M 0 120 C 220 120 420 180 520 280 C 600 360 620 460 560 540 C 660 620 640 760 550 830 C 440 910 260 950 0 970 Z"
        fill="url(#cloud-l-fg-shade)"
      />
      <circle cx="480" cy="180" r="160" fill="url(#cloud-l-fg-glow)" />
      <circle cx="620" cy="360" r="190" fill="url(#cloud-l-fg-glow)" />
      <circle cx="700" cy="560" r="210" fill="url(#cloud-l-fg-glow)" />
      <circle cx="630" cy="760" r="180" fill="url(#cloud-l-fg-glow)" />
      <circle cx="460" cy="910" r="170" fill="url(#cloud-l-fg-glow)" />
    </svg>
  );
}

function LeftCloudBankMg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-l-mg-base" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#FFFCF7" stopOpacity="0.98" />
          <stop offset="35%" stopColor="#F8F4EC" stopOpacity="0.96" />
          <stop offset="70%" stopColor="#E9DEC9" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#D8C8AF" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="cloud-l-mg-shade" x1="20%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#DFD0B8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C4B094" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <path
        d="M 0 0 L 460 0 C 530 60 590 120 570 190 C 660 250 710 330 670 410 C 760 480 770 580 720 670 C 790 750 760 850 680 910 C 600 960 520 985 430 1000 L 0 1000 Z"
        fill="url(#cloud-l-mg-base)"
      />
      <path
        d="M 0 180 C 180 190 340 260 440 360 C 510 430 530 540 480 620 C 560 700 530 810 440 880 C 320 940 180 970 0 980 Z"
        fill="url(#cloud-l-mg-shade)"
      />
    </svg>
  );
}

function LeftCloudBankBg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-l-bg-base" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F8F4EC" stopOpacity="0.9" />
          <stop offset="80%" stopColor="#E6D9C3" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#D4C3A9" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M 0 0 L 590 0 C 660 100 730 170 710 260 C 790 350 820 460 770 560 C 840 660 830 780 750 870 C 680 940 590 980 490 1000 L 0 1000 Z"
        fill="url(#cloud-l-bg-base)"
      />
    </svg>
  );
}

function RightCloudBankFg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-r-fg-base" x1="100%" y1="0%" x2="0%" y2="80%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.99" />
          <stop offset="40%" stopColor="#F8F4EC" stopOpacity="0.98" />
          <stop offset="75%" stopColor="#ECE2D0" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#DDD0BC" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="cloud-r-fg-shade" x1="100%" y1="0%" x2="20%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#E2D4BE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C8B59B" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="cloud-r-fg-glow" cx="60%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#F8F4EC" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E5D8C2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M 1000 0 L 480 0 C 420 80 350 110 370 180 C 280 220 220 300 260 380 C 180 440 150 540 190 630 C 120 700 130 800 200 870 C 260 930 330 970 420 1000 L 1000 1000 Z"
        fill="url(#cloud-r-fg-base)"
      />
      <path
        d="M 1000 120 C 780 120 580 180 480 280 C 400 360 380 460 440 540 C 340 620 360 760 450 830 C 560 910 740 950 1000 970 Z"
        fill="url(#cloud-r-fg-shade)"
      />
      <circle cx="520" cy="180" r="160" fill="url(#cloud-r-fg-glow)" />
      <circle cx="380" cy="360" r="190" fill="url(#cloud-r-fg-glow)" />
      <circle cx="300" cy="560" r="210" fill="url(#cloud-r-fg-glow)" />
      <circle cx="370" cy="760" r="180" fill="url(#cloud-r-fg-glow)" />
      <circle cx="540" cy="910" r="170" fill="url(#cloud-r-fg-glow)" />
    </svg>
  );
}

function RightCloudBankMg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-r-mg-base" x1="100%" y1="0%" x2="0%" y2="85%">
          <stop offset="0%" stopColor="#FFFCF7" stopOpacity="0.98" />
          <stop offset="35%" stopColor="#F8F4EC" stopOpacity="0.96" />
          <stop offset="70%" stopColor="#E9DEC9" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#D8C8AF" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="cloud-r-mg-shade" x1="80%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EC" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#DFD0B8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C4B094" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <path
        d="M 1000 0 L 540 0 C 470 60 410 120 430 190 C 340 250 290 330 330 410 C 240 480 230 580 280 670 C 210 750 240 850 320 910 C 400 960 480 985 570 1000 L 1000 1000 Z"
        fill="url(#cloud-r-mg-base)"
      />
      <path
        d="M 1000 180 C 820 190 660 260 560 360 C 490 430 470 540 520 620 C 440 700 470 810 560 880 C 680 940 820 970 1000 980 Z"
        fill="url(#cloud-r-mg-shade)"
      />
    </svg>
  );
}

function RightCloudBankBg() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="aerial-cloud-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloud-r-bg-base" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F8F4EC" stopOpacity="0.9" />
          <stop offset="80%" stopColor="#E6D9C3" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#D4C3A9" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M 1000 0 L 410 0 C 340 100 270 170 290 260 C 210 350 180 460 230 560 C 160 660 170 780 250 870 C 320 940 410 980 510 1000 L 1000 1000 Z"
        fill="url(#cloud-r-bg-base)"
      />
    </svg>
  );
}

export function KeratonAerialSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const cloudLeftBgRef = useRef<HTMLDivElement | null>(null);
  const cloudLeftMgRef = useRef<HTMLDivElement | null>(null);
  const cloudLeftFgRef = useRef<HTMLDivElement | null>(null);
  const cloudRightBgRef = useRef<HTMLDivElement | null>(null);
  const cloudRightMgRef = useRef<HTMLDivElement | null>(null);
  const cloudRightFgRef = useRef<HTMLDivElement | null>(null);
  const cloudCenterRef = useRef<HTMLDivElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const hookRef = useRef<HTMLDivElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const applyProgress = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = clamp(-rect.top / scrollable, 0, 1);

      const promptFade = 1 - easeOutCubic(clamp(rawProgress / 0.2, 0, 1));
      const cloudPart = easeInOutQuad(clamp(rawProgress / 0.84, 0, 1));
      const centerVeilFade = 1 - easeOutCubic(clamp(rawProgress / 0.26, 0, 1));
      const globalCloudFade = 1 - easeOutCubic(clamp((rawProgress - 0.74) / 0.24, 0, 1));
      const cameraEase = easeOutCubic(rawProgress);
      const storyReveal = easeOutCubic(clamp((rawProgress - 0.38) / 0.28, 0, 1));

      if (cameraRef.current) {
        const scale = 1.08 - cameraEase * 0.08;
        const translateY = (1 - cameraEase) * 14;
        cameraRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (cloudCenterRef.current) {
        const scale = 1 + cloudPart * 0.25;
        cloudCenterRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        cloudCenterRef.current.style.opacity = (centerVeilFade * 0.95).toFixed(3);
      }

      if (cloudLeftBgRef.current) {
        const x = -cloudPart * 92;
        cloudLeftBgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudLeftBgRef.current.style.opacity = (globalCloudFade * 0.95).toFixed(3);
      }

      if (cloudLeftMgRef.current) {
        const x = -cloudPart * 106;
        cloudLeftMgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudLeftMgRef.current.style.opacity = (globalCloudFade * 0.98).toFixed(3);
      }

      if (cloudLeftFgRef.current) {
        const x = -cloudPart * 122;
        cloudLeftFgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudLeftFgRef.current.style.opacity = (globalCloudFade * 0.98).toFixed(3);
      }

      if (cloudRightBgRef.current) {
        const x = cloudPart * 92;
        cloudRightBgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudRightBgRef.current.style.opacity = (globalCloudFade * 0.95).toFixed(3);
      }

      if (cloudRightMgRef.current) {
        const x = cloudPart * 106;
        cloudRightMgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudRightMgRef.current.style.opacity = (globalCloudFade * 0.98).toFixed(3);
      }

      if (cloudRightFgRef.current) {
        const x = cloudPart * 122;
        cloudRightFgRef.current.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
        cloudRightFgRef.current.style.opacity = (globalCloudFade * 0.98).toFixed(3);
      }

      if (promptRef.current) {
        const promptY = (1 - promptFade) * -22;
        promptRef.current.style.transform = `translate3d(0, ${promptY.toFixed(2)}px, 0)`;
        promptRef.current.style.opacity = promptFade.toFixed(3);
      }

      if (storyRef.current) {
        const storyY = (1 - storyReveal) * 20;
        storyRef.current.style.transform = `translate3d(0, ${storyY.toFixed(2)}px, 0)`;
        storyRef.current.style.opacity = storyReveal.toFixed(3);
      }

      if (hookRef.current) {
        hookRef.current.dataset["aerialProgress"] = rawProgress.toFixed(4);
      }
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(applyProgress);
      }
    };

    applyProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="keratonAerialSection"
      className="keraton-aerial-section"
      aria-label="Penyingkapan Udara Kompleks Keraton Surakarta"
      ref={sectionRef}
    >
      <div className="keraton-aerial-sticky">
        <div className="keraton-aerial-scene" ref={cameraRef}>
          {!imageError && (
            <img
              src={AERIAL_IMAGE_WEBP}
              alt="Pemandangan udara Kompleks Keraton Kasunanan Surakarta Hadiningrat"
              className="keraton-aerial-photo"
              onError={() => setImageError(true)}
            />
          )}
          <div
            id="keratonAerial3D"
            className="aerial-3d-hook"
            data-aerial-progress="0"
            ref={hookRef}
          />
        </div>

        <div className="aerial-edge-scrim" aria-hidden="true" />

        <div className="aerial-clouds" aria-hidden="true">
          <div className="aerial-cloud aerial-cloud-center-veil" ref={cloudCenterRef} />

          <div
            className="aerial-cloud-bank aerial-cloud-bank-left aerial-cloud-layer-bg"
            ref={cloudLeftBgRef}
          >
            <LeftCloudBankBg />
          </div>
          <div
            className="aerial-cloud-bank aerial-cloud-bank-right aerial-cloud-layer-bg"
            ref={cloudRightBgRef}
          >
            <RightCloudBankBg />
          </div>

          <div
            className="aerial-cloud-bank aerial-cloud-bank-left aerial-cloud-layer-mg"
            ref={cloudLeftMgRef}
          >
            <LeftCloudBankMg />
          </div>
          <div
            className="aerial-cloud-bank aerial-cloud-bank-right aerial-cloud-layer-mg"
            ref={cloudRightMgRef}
          >
            <RightCloudBankMg />
          </div>

          <div
            className="aerial-cloud-bank aerial-cloud-bank-left aerial-cloud-layer-fg"
            ref={cloudLeftFgRef}
          >
            <LeftCloudBankFg />
          </div>
          <div
            className="aerial-cloud-bank aerial-cloud-bank-right aerial-cloud-layer-fg"
            ref={cloudRightFgRef}
          >
            <RightCloudBankFg />
          </div>
        </div>

        <div className="aerial-prompt" ref={promptRef}>
          <div className="aerial-prompt-pill">
            <p className="aerial-prompt-text">Scroll untuk Menyingkap Warisan</p>
          </div>
        </div>

        <div className="aerial-story-overlay" ref={storyRef}>
          <p className="aerial-story-eyebrow">
            <span />
            WARISAN KERATON SURAKARTA
            <span />
          </p>
          <h2 className="aerial-story-title">Napas Waktu di Pelataran</h2>
          <p className="aerial-story-body">
            Di antara teduh pepohonan dan sunyi yang berwibawa, pelataran tua ini merawat sejarah,
            tata krama, dan ingatan yang tak lekang oleh zaman.
          </p>
        </div>
      </div>
    </section>
  );
}

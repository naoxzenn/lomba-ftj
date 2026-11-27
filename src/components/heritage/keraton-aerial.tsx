import { useEffect, useRef, useState } from 'react';

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

const AERIAL_CANDIDATES = [
  '/images/keraton-2.png',
  '/image/keraton-2.png',
  './public/image/keraton-2.png',
  '/public/image/keraton-2.png',
];

export function KeratonAerialSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const cloudTopRef = useRef<HTMLDivElement | null>(null);
  const cloudLeftRef = useRef<HTMLDivElement | null>(null);
  const cloudRightRef = useRef<HTMLDivElement | null>(null);
  const cloudBottomRef = useRef<HTMLDivElement | null>(null);
  const cloudCenterRef = useRef<HTMLDivElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const hookRef = useRef<HTMLDivElement | null>(null);
  const [srcIndex, setSrcIndex] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const applyProgress = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = clamp(-rect.top / scrollable, 0, 1);

      const promptFade = 1 - easeOutCubic(clamp(rawProgress / 0.25, 0, 1));
      const cloudPart = easeInOutQuad(clamp((rawProgress - 0.04) / 0.78, 0, 1));
      const centerVeilFade = 1 - easeOutCubic(clamp(rawProgress / 0.38, 0, 1));
      const cameraEase = easeOutCubic(rawProgress);
      const storyReveal = easeOutCubic(clamp((rawProgress - 0.36) / 0.28, 0, 1));

      if (cameraRef.current) {
        const scale = 1.1 - cameraEase * 0.1;
        const translateY = (1 - cameraEase) * 18;
        cameraRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (cloudCenterRef.current) {
        const scale = 1 + cloudPart * 0.35;
        cloudCenterRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        cloudCenterRef.current.style.opacity = (centerVeilFade * 0.72).toFixed(3);
      }

      if (cloudTopRef.current) {
        const y = -cloudPart * 85;
        const scale = 1 + cloudPart * 0.24;
        cloudTopRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        cloudTopRef.current.style.opacity = (1 - cloudPart * 0.94).toFixed(3);
      }

      if (cloudLeftRef.current) {
        const x = -cloudPart * 88;
        const y = -cloudPart * 12;
        const scale = 1 + cloudPart * 0.2;
        cloudLeftRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        cloudLeftRef.current.style.opacity = (1 - cloudPart * 0.88).toFixed(3);
      }

      if (cloudRightRef.current) {
        const x = cloudPart * 88;
        const y = -cloudPart * 10;
        const scale = 1 + cloudPart * 0.2;
        cloudRightRef.current.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        cloudRightRef.current.style.opacity = (1 - cloudPart * 0.88).toFixed(3);
      }

      if (cloudBottomRef.current) {
        const y = cloudPart * 82;
        const scale = 1 + cloudPart * 0.26;
        cloudBottomRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        cloudBottomRef.current.style.opacity = (1 - cloudPart * 0.9).toFixed(3);
      }

      if (promptRef.current) {
        const promptY = (1 - promptFade) * -18;
        promptRef.current.style.transform = `translate3d(0, ${promptY.toFixed(2)}px, 0)`;
        promptRef.current.style.opacity = promptFade.toFixed(3);
      }

      if (storyRef.current) {
        const storyY = (1 - storyReveal) * 20;
        storyRef.current.style.transform = `translate3d(0, ${storyY.toFixed(2)}px, 0)`;
        storyRef.current.style.opacity = storyReveal.toFixed(3);
      }

      if (hookRef.current) {
        hookRef.current.dataset['aerialProgress'] = rawProgress.toFixed(4);
      }
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(applyProgress);
      }
    };

    applyProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentSrc = AERIAL_CANDIDATES[srcIndex];

  return (
    <section
      id="keratonAerialSection"
      className="keraton-aerial-section"
      aria-label="Penyingkapan Udara Kompleks Keraton Surakarta"
      ref={sectionRef}
    >
      <div className="keraton-aerial-sticky">
        <div className="keraton-aerial-scene" ref={cameraRef}>
          {currentSrc && (
            <img
              src={currentSrc}
              alt=""
              className="keraton-aerial-photo"
              onError={() => {
                if (srcIndex < AERIAL_CANDIDATES.length - 1) {
                  setSrcIndex((prev) => prev + 1);
                } else {
                  setSrcIndex(AERIAL_CANDIDATES.length);
                }
              }}
            />
          )}
          <div id="keratonAerial3D" className="aerial-3d-hook" data-aerial-progress="0" ref={hookRef} />
        </div>

        <div className="aerial-edge-scrim" aria-hidden="true" />

        <div className="aerial-clouds" aria-hidden="true">
          <div className="aerial-cloud aerial-cloud-center" ref={cloudCenterRef} />
          <div className="aerial-cloud aerial-cloud-top" ref={cloudTopRef} />
          <div className="aerial-cloud aerial-cloud-left" ref={cloudLeftRef} />
          <div className="aerial-cloud aerial-cloud-right" ref={cloudRightRef} />
          <div className="aerial-cloud aerial-cloud-bottom" ref={cloudBottomRef} />
        </div>

        <div className="aerial-prompt" ref={promptRef}>
          <p className="aerial-prompt-text">Scroll untuk Menyingkap Warisan</p>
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

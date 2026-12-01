import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heritageItems } from "@/lib/heritage";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "1745",
    title: "Lahirnya Surakarta",
    story: heritageItems.find((i) => i.id === "keraton")!.story,
  },
  {
    year: "1757",
    title: "Pura Mangkunegaran",
    story: heritageItems.find((i) => i.id === "mangkunegaran")!.story,
  },
  {
    year: "1890",
    title: "Museum Radya Pustaka",
    story: heritageItems.find((i) => i.id === "museum")!.story,
  },
  {
    year: "KINI",
    title: "Warisan yang Hidup",
    story:
      "Sejak berdirinya Keraton Surakarta pada 1745, Solo tumbuh menjadi ruang pertemuan antara kekuasaan, kesenian, dan kehidupan. Di sini, warisan bukan hanya dikenang — ia hadir dalam keseharian, dari sapaan di lorong kampung hingga alunan gamelan.",
  },
];

export function HistoryCinematicSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const pinEl = pinnedRef.current;
    const stageEl = stageRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !pinEl || !stageEl || !trackEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)",
      },
      (context) => {
        const { isDesktop } = context.conditions ?? {
          isDesktop: true,
          isMobile: false,
        };
        const stepCount = milestones.length - 1;
        const slotHeight = () => stageEl.clientHeight || window.innerHeight * 0.6;
        const scrollPerStep = isDesktop ? 0.95 : 0.75;

        gsap.set(trackEl, { y: 0 });
        if (railProgressRef.current) {
          gsap.set(railProgressRef.current, { scaleY: 0 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${window.innerHeight * stepCount * scrollPerStep}`,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIndex = Math.min(stepCount, Math.round(self.progress * stepCount));
              setActiveIndex(nextIndex);
            },
          },
        });

        tl.to(
          trackEl,
          {
            y: () => -slotHeight() * stepCount,
            ease: "none",
            duration: stepCount,
          },
          0,
        );

        if (railProgressRef.current) {
          tl.to(
            railProgressRef.current,
            {
              scaleY: 1,
              ease: "none",
              duration: stepCount,
            },
            0,
          );
        }
      },
    );

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  return (
    <section id="sejarah" className="kisah-section scroll-mt-24" ref={sectionRef}>
      <div className="kisah-pinned" ref={pinnedRef}>
        <div className="kisah-bg" aria-hidden="true" />
        <div className="kisah-bg-overlay" aria-hidden="true" />

        <div className="kisah-shell section-wrap">
          <header className="kisah-header">
            <p className="eyebrow kisah-eyebrow">SEJARAH SEBUAH KOTA</p>
            <h2 className="kisah-headline">
              Berakar pada tradisi.
              <br />
              <em>Berdenyut hingga kini.</em>
            </h2>
            <div className="kisah-divider" aria-hidden="true" />
          </header>

          <div className="kisah-stage" ref={stageRef}>
            <div className="kisah-rail" aria-hidden="true">
              <div className="kisah-rail-progress" ref={railProgressRef} />
            </div>

            <div className="kisah-track" ref={trackRef}>
              {milestones.map((m, i) => (
                <article
                  key={m.year}
                  className={`kisah-milestone${activeIndex === i ? " is-active" : ""}`}
                  aria-current={activeIndex === i ? "step" : undefined}
                >
                  <span className="kisah-year-bg" aria-hidden="true">
                    {m.year}
                  </span>
                  <div className="kisah-milestone-content">
                    <span className="kisah-node" aria-hidden="true" />
                    <strong className="kisah-year">{m.year}</strong>
                    <h3 className="kisah-title">{m.title}</h3>
                    <p className="kisah-story">{m.story}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

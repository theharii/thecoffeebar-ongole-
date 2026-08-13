import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal.jsx";
import Counter from "./Counter.jsx";

gsap.registerPlugin(ScrollTrigger);

const COPY =
  "We are coffee makers and snack believers. From the first espresso at dawn to the last chocolate shake at night, we have been Ongole's neighbourhood spot for freshly brewed coffee and honest food — served with a smile, seven days a week.";

export default function About() {
  const rootRef = useRef(null);
  const copyRef = useRef(null);

  /* Word-by-word scrub reveal + frame scale-in */
  useEffect(() => {
    const root = rootRef.current;
    const el = copyRef.current;
    if (!root || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="inline-block"><span>${w}</span></span>`).join(" ");
    const inner = el.querySelectorAll("span > span");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true },
        }
      );
      gsap.from(root.querySelector(".about-frame"), {
        scale: 1.06,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root.querySelector(".about-frame"), start: "top 85%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={rootRef} className="section-y">
      <div className="container-x">
        <Reveal className="mb-14 md:mb-20">
          <p className="eyebrow">We are coffee makers</p>
          <h2 className="h-display text-display">
            The people behind
            <br />
            your <em className="italic text-caramel-deep">pour</em>
          </h2>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          {/* Media */}
          <Reveal y={30}>
            <div className="relative">
              <div className="about-frame relative aspect-[4/5] overflow-hidden rounded-lg shadow-card">
                <img
                  src="/img/photo-b.jpg"
                  alt="The Coffee Bar counter and coffee"
                  className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-black/10"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(26,27,31,0.08)]" />
              </div>

              {/* Rotating stamp */}
              <div className="absolute -bottom-5 -right-5 grid h-32 w-32 place-items-center rounded-full bg-caramel text-ink shadow-card md:-right-8">
                <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full [animation:spin_18s_linear_infinite]" aria-hidden="true">
                  <defs>
                    <path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                  </defs>
                  <text className="text-[10.5px] font-bold uppercase tracking-[0.14em]" fill="currentColor">
                    <textPath href="#circ">THE COFFEE BAR · ONGOLE · EST. SINCE DAY ONE ·</textPath>
                  </text>
                </svg>
                <span aria-hidden="true" className="text-2xl">☕</span>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <p
              ref={copyRef}
              className="font-display text-[clamp(1.45rem,2.6vw,2.05rem)] leading-[1.5] text-ink"
            >
              {COPY}
            </p>
            <p className="mt-6 max-w-md text-copy text-ink-soft">
              Dine in or take away. The kettle is always on, and the welcome is always warm.
            </p>

            <div className="mt-11 grid grid-cols-3 gap-5 border-t border-ink/15 pt-9">
              <div>
                <Counter to={4.3} decimals={1} className="block font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-none text-ink" />
                <span className="mt-2 block text-xs font-bold uppercase tracking-[0.06em] text-ink-soft">
                  Google rating ★
                </span>
              </div>
              <div>
                <Counter to={7} className="block font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-none text-ink" />
                <span className="mt-2 block text-xs font-bold uppercase tracking-[0.06em] text-ink-soft">
                  Days open a week
                </span>
              </div>
              <div>
                <Counter to={900} suffix="+" className="block font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-none text-ink" />
                <span className="mt-2 block text-xs font-bold uppercase tracking-[0.06em] text-ink-soft">
                  Reviews online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}

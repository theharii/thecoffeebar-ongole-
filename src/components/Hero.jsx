import { useEffect, useRef } from "react";
import gsap from "gsap";
import CoffeeBean from "./CoffeeBean.jsx";
import HoverTip from "./HoverTip.jsx";

/* Minimal inline facts — text only, low contrast */
const FACTS = ["7:30 AM – 10 PM · Open daily", "Siva Prasad Colony, Ongole", "4.3 ★ on Google"];

export default function Hero({ loaded }) {
  const root = useRef(null);
  const played = useRef(false);

  /* Hide intro elements on first paint so nothing flashes before the timeline plays */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-hero-bean]", { y: -52, rotate: -150, scale: 0.25, opacity: 0 });
      gsap.set("[data-hero-steam]", { opacity: 0, y: 8 });
      gsap.set("[data-hero-eyebrow]", { y: 14, opacity: 0 });
      gsap.set("[data-hero-title]", { y: 22, opacity: 0 });
      gsap.set("[data-hero-sub]", { y: 18, opacity: 0 });
      gsap.set("[data-hero-cta] > *", { y: 14, opacity: 0 });
      gsap.set("[data-hero-facts]", { opacity: 0 });
      gsap.set("[data-hero-photo]", { y: 30, opacity: 0 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!loaded || played.current) return;
    played.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      /*
       * Entrance choreography — the bean "brews" the page:
       * 1. Bean drops in with a spin + settle
       * 2. Steam rises and drifts off
       * 3. Text stages fade up in sequence, photo last
       */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-bean]",
        { y: -52, rotate: -150, scale: 0.25, opacity: 0 },
        { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 1.1, ease: "back.out(1.7)" },
        0.1
      )
        .fromTo(
          "[data-hero-steam]",
          { opacity: 0, y: 8 },
          { opacity: 0.8, y: -6, duration: 0.7, ease: "power2.out" },
          0.95
        )
        .to(
          "[data-hero-steam]",
          { opacity: 0.12, y: -16, duration: 1.2, ease: "sine.inOut" },
          1.6
        )
        .fromTo("[data-hero-eyebrow]", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.5)
        .fromTo("[data-hero-title]", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.65)
        .fromTo("[data-hero-sub]", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.85)
        .fromTo("[data-hero-cta] > *", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, 1.0)
        .fromTo("[data-hero-facts]", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.2)
        .fromTo("[data-hero-photo]", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out" }, 1.25);
    }, root);

    return () => ctx.revert();
  }, [loaded]);

  return (
    <section ref={root} className="relative overflow-hidden bg-cream text-ink">
      {/* Minimal centered headline */}
      <div className="container-x pb-14 pt-32 text-center md:pt-40">
        {/* Bean mark — drops in and steams during the intro */}
        <div data-hero-bean className="relative mx-auto mb-8 h-16 w-16 md:h-20 md:w-20">
          <div data-hero-steam className="pointer-events-none absolute -inset-x-7 -top-9 h-14 opacity-0">
            <svg viewBox="0 0 72 56" fill="none" className="h-full w-full" aria-hidden="true">
              <path
                d="M14 52 C10 40 22 36 18 24 M36 52 C32 40 44 36 40 24 M58 52 C54 40 66 36 62 24"
                stroke="#c8925a"
                strokeWidth="2.6"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>
          <HoverTip label="Freshly roasted · every morning" side="bottom" className="flex h-full w-full">
            <CoffeeBean className="h-full w-full drop-shadow-[0_10px_22px_rgba(200,146,90,0.4)]" />
          </HoverTip>
        </div>

        <p data-hero-eyebrow className="eyebrow mb-5 text-pretty">
          Specialty café · Ongole
        </p>

        <h1
          data-hero-title
          className="mx-auto font-display text-[clamp(2.9rem,7.5vw,5.75rem)] leading-[1.02] tracking-[-0.015em] text-ink text-balance"
        >
          The Coffee <em className="italic text-caramel-deep">Bar</em>
        </h1>

        <p data-hero-sub className="mx-auto mt-6 max-w-xl text-lead font-light text-ink-soft text-pretty">
          Freshly brewed coffee, hand-crafted shakes and honest food — served warm,
          seven days a week, in the heart of Ongole.
        </p>

        <div data-hero-cta className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <HoverTip label="Coffee · shakes · pizzas · bakes" side="bottom" className="flex">
            <a href="#menu" className="btn btn--caramel btn--lg">
              Explore the menu
            </a>
          </HoverTip>
          <HoverTip label="Opens in Google Maps" side="bottom" className="flex">
            <a href="#visit" className="link-line text-ink">
              Get directions
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </HoverTip>
        </div>

        <p data-hero-facts className="mt-12 text-[0.8rem] font-bold uppercase tracking-[0.18em] text-ink-faint">
          {FACTS.join("  ·  ")}
        </p>
      </div>

      {/* Main shop image — the centerpiece (links to the Google Maps listing) */}
      <div data-hero-photo className="container-x pb-20 md:pb-24">
        <HoverTip label="View on Google Maps" side="bottom" className="block">
          <a
            href="https://maps.google.com/?q=15.4972418,80.025335"
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-lg shadow-card transition-shadow duration-300 hover:shadow-[0_30px_60px_-24px_rgba(26,27,31,0.45)]"
          >
            <img
              src="/img/photo-a.jpg"
              alt="The Coffee Bar, Siva Prasad Colony, Ongole — the main shop"
              className="aspect-[16/9] w-full object-cover object-center outline outline-1 -outline-offset-1 outline-black/10"
            />
          </a>
        </HoverTip>
      </div>
    </section>
  );
}

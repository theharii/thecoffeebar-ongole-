import { useEffect, useRef } from "react";
import gsap from "gsap";
import CoffeeBean from "./CoffeeBean.jsx";

export default function Preloader({ onDone }) {
  const ref = useRef(null);
  const brandRef = useRef(null);
  const beanRef = useRef(null);
  const steamRef = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      onDone();
      return;
    }

    /* Split brand into letters for the stagger reveal (idempotent — survives StrictMode remount) */
    const brand = brandRef.current;
    if (!brand.dataset.split) {
      brand.innerHTML = brand.textContent
        .split("")
        .map((c) => `<span>${c === " " ? "&nbsp;" : c}</span>`)
        .join("");
      brand.dataset.split = "1";
    }

    const finish = () => {
      gsap.set(el, { display: "none" });
      if (!done.current) {
        done.current = true;
        onDone();
      }
    };

    const bean = beanRef.current;
    const steam = steamRef.current;

    /* Bean intro: springs in with a spin, steam rises, then brand + bar */
    gsap.set(bean, { scale: 0.2, rotate: -160, opacity: 0 });
    gsap.set(steam, { opacity: 0, y: 10 });

    const tl = gsap.timeline({ onComplete: finish });
    tl.to(bean, { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: "back.out(1.5)" }, 0.15)
      .to(steam, { opacity: 0.85, y: -8, duration: 0.5, ease: "power2.out" }, 0.75)
      .to(steam, { opacity: 0.25, y: -14, duration: 0.9, repeat: 1, yoyo: true, ease: "sine.inOut" }, 1.35)
      .fromTo(
        brand.querySelectorAll("span"),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: "power3.out" },
        0.95
      )
      .to(el.querySelector(".preloader__bar"), { opacity: 0, duration: 0.3 }, 1.85)
      .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.9);

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div className="text-center">
        {/* Bean + steam */}
        <div className="relative mx-auto mb-6 h-28 w-28">
          <div ref={steamRef} className="absolute inset-x-4 -top-6 h-10">
            <svg viewBox="0 0 48 40" fill="none" className="h-full w-full" aria-hidden="true">
              <path d="M10 38 C6 26 16 22 12 12 M24 38 C20 26 30 22 26 12 M38 38 C34 26 44 22 40 12" stroke="#e5b980" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
          <div ref={beanRef} className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]">
            <CoffeeBean className="h-full w-full" />
          </div>
        </div>

        <div ref={brandRef} className="preloader__brand">
          The Coffee Bar
        </div>
        <span className="preloader__bar">
          <i />
        </span>
      </div>
    </div>
  );
}

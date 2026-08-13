import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const LINKS = [
  ["#about", "About"],
  ["#menu", "Menu"],
  ["#gallery", "Gallery"],
  ["#reviews", "Reviews"],
  ["#visit", "Visit"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef(null);
  const lastY = useRef(0);

  /* Scroll state + hide-on-scroll-down */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 240 && y > lastY.current && !open) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  /* Mobile menu animation */
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(menu, { clipPath: open ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)", visibility: open ? "visible" : "hidden" });
      return;
    }
    if (open) {
      gsap.set(menu, { visibility: "visible" });
      gsap.to(menu, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(
        menu.querySelectorAll("a"),
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, delay: 0.3, ease: "power3.out" }
      );
      gsap.fromTo(
        menu.querySelector(".mobile-foot"),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, delay: 0.6, ease: "power3.out" }
      );
    } else {
      gsap.to(menu, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.55,
        ease: "expo.inOut",
        onComplete: () => gsap.set(menu, { visibility: "hidden" }),
      });
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color,transform] duration-500 ${
          scrolled
            ? "border-ink/15 bg-cream/85 shadow-[0_8px_30px_-20px_rgba(26,27,31,0.25)] backdrop-blur-xl"
            : "border-transparent"
        } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          className={`container-x flex items-center justify-between gap-6 transition-[min-height] duration-500 ${
            scrolled ? "min-h-16" : "min-h-[76px]"
          }`}
        >
          <a
            href="#home"
            className="z-[60] font-display text-[1.35rem] tracking-[-0.01em] text-ink transition-colors duration-500"
            aria-label="The Coffee Bar — home"
          >
            The Coffee Bar
          </a>

          <nav className="hidden items-center md:flex" aria-label="Primary">
            {LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="relative flex min-h-11 items-center px-3.5 text-[0.95rem] font-bold text-ink transition-colors duration-300 after:absolute after:bottom-1.5 after:left-3.5 after:right-3.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-caramel-deep after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919966769428"
              className="btn btn--caramel hidden min-h-11 px-5 py-2.5 md:inline-flex"
            >
              Call us
            </a>
            <button
              className={`relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl md:hidden ${
                open ? "is-open" : ""
              }`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`block h-0.5 w-[22px] rounded-full transition-[transform,background-color] duration-300 ${open ? "translate-y-[7px] rotate-45 bg-cream" : "bg-ink"}`} />
              <span className={`block h-0.5 w-[22px] rounded-full transition-[opacity,background-color] duration-300 ${open ? "opacity-0" : "bg-ink"}`} />
              <span className={`block h-0.5 w-[22px] rounded-full transition-[transform,background-color] duration-300 ${open ? "-translate-y-[7px] -rotate-45 bg-cream" : "bg-ink"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobileMenu"
        ref={menuRef}
        aria-hidden={!open}
        className="fixed inset-0 z-[55] flex flex-col justify-center bg-espresso px-8 pb-10 pt-24 [clip-path:inset(0_0_100%_0)]"
        style={{ visibility: "hidden" }}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {LINKS.concat([["#contact", "Contact"]]).map(([href, label], i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-white/15 py-2 font-display text-[clamp(2rem,7vw,3rem)] text-cream"
            >
              <span className="font-body text-xs font-bold tracking-[0.18em] text-caramel">
                0{i + 1}
              </span>
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-foot mt-10 flex flex-col gap-1">
          <a href="tel:+919966769428" className="font-display text-xl text-caramel">
            099667 69428
          </a>
          <span className="text-[0.95rem] text-cream/60">Siva Prasad Colony, Ongole</span>
        </div>
      </div>
    </>
  );
}

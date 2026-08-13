import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal.jsx";

const ICON = {
  pin: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

/* Minimal row — icon, title and value on a hairline divider */
function InfoRow({ icon, title, children }) {
  return (
    <div className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
      <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-full bg-caramel-soft text-caramel-deep">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-lg text-ink">{title}</h3>
        <div className="mt-0.5 text-[0.95rem] leading-relaxed text-ink-soft">{children}</div>
      </div>
    </div>
  );
}

export default function Visit() {
  const mapWrap = useRef(null);
  const iframeRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  /* Lazy-load the map when scrolled near, then fade it in once the tiles load */
  useEffect(() => {
    const wrap = mapWrap.current;
    const frame = iframeRef.current;
    if (!wrap || !frame || frame.getAttribute("src") !== "about:blank") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frame.setAttribute("src", frame.getAttribute("data-src"));
            io.disconnect();
          }
        });
      },
      { rootMargin: "200px" }
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  return (
    <section id="visit" className="section-y">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow">Find us</p>
          <h2 className="h-display text-display">
            Come say <em className="italic text-caramel-deep">hello</em>
          </h2>
        </Reveal>

        <div className="grid items-stretch gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Info */}
          <div className="flex flex-col">
            <Reveal>
              <div className="divide-y divide-ink/10">
                <InfoRow icon={ICON.pin} title="Address">
                  F2WG+W43, Siva Prasad Colony,
                  <br />
                  Ongole, Andhra Pradesh 523002
                </InfoRow>
                <InfoRow icon={ICON.phone} title="Phone">
                  <a
                    href="tel:+919966769428"
                    className="font-bold text-ink transition-colors hover:text-caramel-deep"
                  >
                    099667 69428
                  </a>
                </InfoRow>
                <InfoRow icon={ICON.clock} title="Hours">
                  Monday – Sunday · 7:30 AM – 10:00 PM
                  <br />
                  <span className="text-[0.85rem] text-ink-faint">Kitchen follows café hours · last call 10 PM</span>
                </InfoRow>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-2.5">
              <span className="chip">
                <span className="dot bg-caramel-deep" aria-hidden="true" />
                LGBTQ+ friendly
              </span>
              <span className="chip">Dine-in</span>
              <span className="chip">Takeaway</span>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=15.4972418,80.025335"
                target="_blank"
                rel="noopener"
                className="btn btn--caramel"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-[1.15em] w-[1.15em]" aria-hidden="true">
                  <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                Get directions
              </a>
              <a
                href="https://maps.google.com/?q=15.4972418,80.025335"
                target="_blank"
                rel="noopener"
                className="link-line text-ink"
              >
                View on Google Maps
              </a>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal y={30} className="min-h-96">
            <div
              ref={mapWrap}
              className="relative h-full min-h-96 overflow-hidden rounded-lg bg-cream-2 shadow-card md:min-h-[34rem]"
            >
              {/* Shimmer while the map is still loading */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br from-cream-2 via-cream to-caramel-soft/60 transition-opacity duration-700 ${
                  mapReady ? "opacity-0" : "opacity-100"
                }`}
              />
              <iframe
                ref={iframeRef}
                title="Map — The Coffee Bar, Siva Prasad Colony, Ongole"
                src="about:blank"
                data-src="https://www.google.com/maps?q=15.4972418,80.025335&z=16&output=embed"
                onLoad={(e) => {
                  if (e.currentTarget.src !== "about:blank") setMapReady(true);
                }}
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ${
                  mapReady ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: "saturate(0.92) contrast(1.02)" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Floating glass card — concentric radius: 26px outer, 14px pad, 12px inner */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-4 rounded-sm bg-cream/95 p-3.5 shadow-card backdrop-blur-sm sm:right-auto sm:max-w-xs">
                <div className="min-w-0">
                  <p className="font-display text-base leading-tight text-ink">The Coffee Bar</p>
                  <p className="mt-0.5 truncate text-[0.8rem] text-ink-soft">Siva Prasad Colony · Ongole</p>
                </div>
                <a
                  href="https://maps.google.com/?q=15.4972418,80.025335"
                  target="_blank"
                  rel="noopener"
                  className="link-line whitespace-nowrap text-ink"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

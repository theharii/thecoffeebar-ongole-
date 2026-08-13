import { useState } from "react";
import Reveal from "./Reveal.jsx";
import Lightbox from "./Lightbox.jsx";

const PHOTOS = [
  { src: "/img/photo-a.jpg", alt: "The Coffee Bar interior", caption: "The bar · Siva Prasad Colony", wide: true },
  { src: "/img/photo-b.jpg", alt: "Counter and freshly made coffee", caption: "Freshly made, every time", tall: true },
  { src: "/img/photo-c.jpg", alt: "Signature shake at The Coffee Bar", caption: "Shakes worth the detour", tall: true },
];

export default function Gallery() {
  const [open, setOpen] = useState(-1);

  return (
    <section id="gallery" className="section-y">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow">Inside the bar</p>
          <h2 className="h-display text-display">
            Take a look <em className="italic text-caramel-deep">around</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 [grid-auto-flow:dense]">
          {PHOTOS.map((photo, i) => (
            <Reveal
              key={photo.src}
              delay={i * 0.09}
              className={`${photo.wide ? "md:col-span-2" : ""} ${photo.tall ? "md:row-span-2 md:min-h-[30rem]" : "md:min-h-60"} min-h-72`}
            >
              <figure
                className="group relative h-full min-h-72 cursor-zoom-in overflow-hidden rounded-lg shadow-soft md:min-h-0"
                onClick={() => setOpen(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
                aria-label={`Open photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:saturate-[1.08]"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-espresso/55 px-4 py-1.5 text-sm font-bold text-cream opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delay={0.12} className="md:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-espresso p-8 text-cream md:p-10">
              <p className="max-w-md text-cream/85">
                Craving more? There's a whole photo album waiting on Google Maps.
              </p>
              <a
                href="https://maps.google.com/?q=15.4972418,80.025335"
                target="_blank"
                rel="noopener"
                className="btn btn--caramel"
              >
                See photos on Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <Lightbox photos={PHOTOS} index={open} onClose={() => setOpen(-1)} onNav={setOpen} />
    </section>
  );
}

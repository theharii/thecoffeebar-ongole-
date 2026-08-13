import Reveal from "./Reveal.jsx";
import Counter from "./Counter.jsx";

/* Sample testimonials — replace these quotes with real reviews from your Google Maps listing */
const REVIEWS = [
  {
    initial: "S",
    name: "Srinivas R.",
    stars: "★★★★★",
    text: "Best filter coffee in Ongole, hands down. The shakes are huge and the staff always treat you like family. My go-to spot every weekend.",
  },
  {
    initial: "P",
    name: "Priya K.",
    stars: "★★★★☆",
    text: "Great food and an even better vibe. Their pizzas are surprisingly good for a coffee bar, and the place is spotless. Highly recommended.",
  },
  {
    initial: "A",
    name: "Arjun M.",
    stars: "★★★★★",
    text: "Came for a quick coffee, stayed for two hours. Super friendly baristas, creamy cappuccino, and birthday cakes that taste homemade.",
  },
];

const AVATAR_BG = ["bg-caramel", "bg-[#d9b38c]", "bg-[#e8cba6]"];

export default function Reviews() {
  return (
    <section id="reviews" className="section-y bg-espresso text-cream">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow eyebrow--light">Our awesome customers</p>
          <h2 className="h-display text-display text-cream">
            Check what they
            <br />
            have to <em className="italic text-caramel">say</em>
          </h2>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Score */}
          <Reveal y={30} className="lg:sticky lg:top-28">
            <img src="/img/gmaps-light.png" alt="Google Maps" width="180" height="38" className="mb-6 opacity-90" />
            <div className="flex items-center gap-5">
              <Counter
                to={4.3}
                decimals={1}
                className="font-display text-[clamp(4rem,8vw,6.5rem)] leading-[0.95] text-caramel"
              />
              <div className="flex flex-col gap-1">
                <img src="/img/stars.png" alt="4.3 out of 5 stars" width="148" height="52" className="h-[52px]" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-cream/60">out of 5</span>
              </div>
            </div>
            <p className="my-6 max-w-sm text-cream/70">
              Rated by hundreds of customers on Google Maps.
            </p>
            <a
              href="https://maps.google.com/?q=15.4972418,80.025335"
              target="_blank"
              rel="noopener"
              className="btn btn--caramel"
            >
              Read all reviews
            </a>
          </Reveal>

          {/* Cards */}
          <div className="flex flex-col gap-4">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.name} delay={i * 0.09}>
                <blockquote className="rounded-lg border border-white/15 bg-espresso-2 p-7 transition-[transform,background-color] duration-400 hover:-translate-y-1 hover:bg-espresso-3">
                  <div className="mb-4 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 flex-none place-items-center rounded-full font-bold ${AVATAR_BG[i % AVATAR_BG.length]} text-ink`}
                    >
                      {review.initial}
                    </span>
                    <div>
                      <cite className="block text-base font-bold not-italic">{review.name}</cite>
                      <span className="text-sm tracking-[0.12em] text-caramel">{review.stars}</span>
                    </div>
                  </div>
                  <p className="text-copy text-cream/85">{review.text}</p>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

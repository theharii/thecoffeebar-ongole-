import Reveal from "./Reveal.jsx";

const COFFEE = ["Espresso", "Cappuccino", "Filter Coffee", "Cold Brew", "Iced Latte", "Cold Coffee"];
const SHAKES = ["Chocolate Shake", "Oreo Shake", "Fruit Shakes", "Fresh Juices", "Mango Lassi", "Blue Lagoon"];
const TEA = ["Masala Chai", "Ginger Tea", "Lemon Tea", "Green Tea", "Hot Chocolate"];
const PIZZAS = ["Margherita Pizza", "Chicken Pizza", "Classic Burger", "Cheese Burger", "Loaded Fries"];
const SANDWICHES = ["Club Sandwich", "Paneer Sandwich", "Veg Nuggets", "French Fries", "Masala Maggi"];
const STARTERS = ["Veg Momos", "Chicken Momos", "Paneer Wrap", "Chicken Wrap", "Garlic Bread"];
const CAKES = ["Pastries", "Cupcakes", "Brownies", "Birthday Cakes", "Bread & Bakes"];
const ICE_CREAM = ["Sundae", "Brownie Fudge", "Fruit Bowl", "Ice Cream Scoops", "Gulkand Kulfi"];

/* Aligned two-column list with vertically-centered bullet */
function MenuList({ items, light = false }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className={`relative pl-4 text-[0.97rem] leading-snug before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:text-[0.62rem] before:content-['✦'] ${
            light ? "text-cream/85 before:text-caramel" : "text-ink-soft before:text-caramel-deep"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function WhiteCard({ num, title, items, delay = 0 }) {
  return (
    <Reveal delay={delay} className="col-span-12 h-full md:col-span-4">
      <div className="relative flex h-full min-h-72 flex-col justify-end rounded-lg border border-ink/10 bg-white p-7 text-ink shadow-soft">
        <span className="absolute right-7 top-7 text-xs font-bold tracking-[0.18em] text-caramel-deep">
          {num}
        </span>
        <h3 className="font-display text-card-title">{title}</h3>
        <MenuList items={items} />
      </div>
    </Reveal>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="section-y">
      <div className="container-x">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-8 md:mb-16">
          <div>
            <p className="eyebrow">What's brewing</p>
            <h2 className="h-display text-display">
              Made fresh,
              <br />
              all day <em className="italic text-caramel-deep">long</em>
            </h2>
          </div>
          <p className="max-w-md text-copy text-ink-soft text-pretty">
            Coffee, shakes, pizzas, burgers and bakes — every order made to order.
            Ask the barista for today's special.
          </p>
        </Reveal>

        <div className="grid grid-cols-12 gap-4">
          {/* Row 1 — Coffee */}
          <Reveal delay={0} className="col-span-12 h-full md:col-span-6">
            <div className="group relative flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-lg bg-espresso p-7 text-cream shadow-soft">
              <span className="absolute left-7 top-7 rounded-full border border-caramel/50 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-caramel">
                House favourite
              </span>
              <span className="absolute right-7 top-7 text-xs font-bold tracking-[0.18em] text-caramel">
                01
              </span>
              <h3 className="font-display text-card-title">Coffee</h3>
              <MenuList light items={COFFEE} />
            </div>
          </Reveal>

          {/* Row 1 — Shakes (photo) */}
          <Reveal delay={0.08} className="col-span-12 h-full md:col-span-6">
            <div className="group relative flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-lg bg-espresso text-cream shadow-soft">
              <img
                src="/img/photo-a-med.jpg"
                alt="Coffee being poured at The Coffee Bar"
                className="absolute inset-0 h-full w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/25 to-espresso/10" />
              <div className="relative p-7">
                <h3 className="font-display text-card-title">Shakes &amp; Beverages</h3>
                <MenuList light items={SHAKES} />
              </div>
            </div>
          </Reveal>

          {/* Row 2 — three white cards */}
          <WhiteCard num="02" title="Tea &amp; Chai" items={TEA} delay={0} />
          <WhiteCard num="03" title="Pizzas &amp; Burgers" items={PIZZAS} delay={0.07} />
          <WhiteCard num="04" title="Sandwiches &amp; Snacks" items={SANDWICHES} delay={0.14} />

          {/* Row 3 — three white cards */}
          <WhiteCard num="05" title="Starters &amp; Wraps" items={STARTERS} delay={0} />
          <WhiteCard num="06" title="Cakes &amp; Bakery" items={CAKES} delay={0.07} />
          <WhiteCard num="07" title="Ice Creams &amp; Desserts" items={ICE_CREAM} delay={0.14} />

          {/* Row 4 — Today's special */}
          <Reveal delay={0.05} className="col-span-12 h-full">
            <div className="group relative flex h-full min-h-80 flex-col overflow-hidden rounded-lg bg-espresso-2 text-cream shadow-soft md:flex-row">
              <div className="flex flex-1 flex-col items-start justify-center gap-4 p-8 md:p-10">
                <p className="eyebrow eyebrow--light">Today's special</p>
                <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.5rem)] leading-tight">
                  One cup in,
                  <br />
                  you'll be back for more
                </h3>
                <a href="#visit" className="link-line text-cream">
                  Visit us today
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
              <div className="relative min-h-52 flex-1 overflow-hidden md:min-h-0">
                <img
                  src="/img/photo-c.jpg"
                  alt="A shake from The Coffee Bar"
                  className="absolute inset-0 h-full w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

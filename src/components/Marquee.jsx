const ITEMS = [
  "Espresso",
  "Filter Coffee",
  "Shakes",
  "Pizzas",
  "Burgers",
  "Cold Brew",
  "Fresh Cakes",
  "Sandwiches",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS].map((item, i) => (
    <span key={i} className="contents">
      <span className="whitespace-nowrap font-display text-[clamp(1.3rem,2.6vw,1.9rem)] text-cream">
        {item}
      </span>
      <i aria-hidden="true" className="text-sm text-caramel not-italic">
        ✦
      </i>
    </span>
  ));

  return (
    <div className="marquee overflow-hidden border-y border-white/10 bg-espresso py-4" aria-hidden="true">
      <div className="marquee-track">{row}</div>
    </div>
  );
}

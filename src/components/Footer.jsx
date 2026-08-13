const NAV = [
  ["#about", "About"],
  ["#menu", "Menu"],
  ["#gallery", "Gallery"],
  ["#reviews", "Reviews"],
  ["#visit", "Visit"],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso pt-16 text-cream">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/15 pb-10">
          <a href="#home" className="font-display text-[clamp(1.6rem,3vw,2.1rem)]">
            The Coffee Bar
          </a>
          <nav className="flex flex-wrap" aria-label="Footer">
            {NAV.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-10 items-center px-3.5 text-[0.95rem] font-bold text-cream/75 transition-colors hover:text-caramel"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid gap-8 py-12 md:grid-cols-3">
          <div>
            <h4 className="mb-3 text-[0.8rem] font-bold uppercase tracking-[0.2em] text-caramel">Visit</h4>
            <p className="text-[0.97rem] text-cream/70">
              F2WG+W43, Siva Prasad Colony,
              <br />
              Ongole, Andhra Pradesh 523002
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-[0.8rem] font-bold uppercase tracking-[0.2em] text-caramel">Hours</h4>
            <p className="text-[0.97rem] text-cream/70">
              Mon – Sun
              <br />
              7:30 AM – 10:00 PM
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-[0.8rem] font-bold uppercase tracking-[0.2em] text-caramel">Say hi</h4>
            <p className="text-[0.97rem] text-cream/70">
              <a href="tel:+919966769428" className="transition-colors hover:text-caramel">
                099667 69428
              </a>
              <br />
              <a href="https://www.instagram.com" target="_blank" rel="noopener" className="transition-colors hover:text-caramel">
                Instagram
              </a>{" "}
              ·{" "}
              <a href="https://maps.google.com/?q=15.4972418,80.025335" target="_blank" rel="noopener" className="transition-colors hover:text-caramel">
                Maps
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-[0.88rem] text-cream/55">
          <p>© {year} The Coffee Bar · Ongole. Rated 4.3 ★ on Google.</p>
          <p className="italic">Brewed with love in Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}

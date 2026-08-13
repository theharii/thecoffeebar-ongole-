import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Preloader from "./components/Preloader.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Menu from "./components/Menu.jsx";
import Gallery from "./components/Gallery.jsx";
import Reviews from "./components/Reviews.jsx";
import Visit from "./components/Visit.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ToTop from "./components/ToTop.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* Lenis smooth scroll, synced with GSAP ScrollTrigger */
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* Anchor links → Lenis-driven smooth scroll */
    const handler = (e) => {
      const anchor = e.currentTarget.getAttribute("href");
      if (!anchor || anchor.length < 2) return;
      const target = document.querySelector(anchor);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    };
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((a) => a.addEventListener("click", handler));

    /* Recalculate triggers once everything (fonts, images) settles */
    const t = setTimeout(() => ScrollTrigger.refresh(), 1200);

    return () => {
      clearTimeout(t);
      links.forEach((a) => a.removeEventListener("click", handler));
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <Preloader onDone={() => setLoaded(true)} />
      <Nav />
      <main id="home">
        <Hero loaded={loaded} />
        <Marquee />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <Visit />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </div>
  );
}

import { useState } from "react";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="section-y">
      <div className="container-x grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="h-display text-display">
            Write us
            <br />
            here
          </h2>
          <p className="mt-6 max-w-md text-copy text-ink-soft">
            Questions, party orders, cake bookings — drop us a line and we'll get back to you
            before your coffee goes cold.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href="tel:+919966769428" className="chip chip--link">
              099667 69428
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener" className="chip chip--link">
              Instagram
            </a>
            <a href="https://maps.google.com/?q=15.4972418,80.025335" target="_blank" rel="noopener" className="chip chip--link">
              Maps
            </a>
          </div>
        </Reveal>

        {/* Demo form — wire submissions to your email or backend before going live */}
        <Reveal y={30}>
          <form
            onSubmit={onSubmit}
            className="grid grid-cols-1 gap-5 rounded-lg border border-ink/10 bg-white p-7 shadow-soft md:grid-cols-2 md:p-10"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[0.82rem] font-bold text-ink-soft">
                Your name
              </label>
              <input id="name" name="name" type="text" placeholder="What should we call you?" className="field-input" required />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[0.82rem] font-bold text-ink-soft">
                Email or phone
              </label>
              <input id="email" name="email" type="text" placeholder="How can we reply?" className="field-input" required />
            </div>
            <div className="col-span-full flex flex-col gap-2">
              <label htmlFor="message" className="text-[0.82rem] font-bold text-ink-soft">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us everything…"
                className="field-input min-h-28 resize-y"
                required
              />
            </div>
            <div className="col-span-full">
              <button type="submit" className="btn btn--caramel btn--lg btn--icon">
                Send message
                <svg viewBox="0 0 24 24" fill="none" className="h-[1.15em] w-[1.15em]" aria-hidden="true">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`mt-3 text-sm font-bold text-[#3d7a4d] transition-opacity duration-300 ${sent ? "opacity-100" : "opacity-0"}`}
              >
                Thanks! Your message is on its way — we'll reply soon. ☕
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

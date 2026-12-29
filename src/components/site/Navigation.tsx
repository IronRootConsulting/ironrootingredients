import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";

const links = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-navy shadow-lg" : "bg-navy/80 backdrop-blur-sm"
      }`}
    >
      <nav className="shell flex items-center justify-between py-4">
        <a href="#top" aria-label="IronRoot Ingredients home">
          <Wordmark tone="light" withTagline={false} />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mono-label text-white/80 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            data-cta="Request a Quote"
            data-cta-location="navigation"
            className="mono-label bg-gold px-5 py-3 text-navy transition-colors hover:bg-gold-strong"
          >
            Request a Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="mono-label border border-gold px-3 py-2 text-gold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 md:hidden">
          <div className="shell flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mono-label py-3 text-white/80"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-cta="Request a Quote"
              data-cta-location="navigation"
              onClick={() => setOpen(false)}
              className="mono-label mt-2 bg-gold px-5 py-3 text-center text-navy"
            >
              Request a Quote
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

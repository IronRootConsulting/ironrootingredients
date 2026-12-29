import { Link } from "@tanstack/react-router";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-navy py-16">
      <div className="shell grid gap-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <Wordmark tone="light" />

        <nav className="flex flex-col gap-3">
          <p className="mono-label text-gold">Navigate</p>
          <Link to="/" hash="about" className="text-sm text-white/75 hover:text-gold">
            About
          </Link>
          <Link to="/" hash="products" className="text-sm text-white/75 hover:text-gold">
            Products
          </Link>
          <Link to="/" hash="contact" className="text-sm text-white/75 hover:text-gold">
            Contact
          </Link>
        </nav>

        <div className="space-y-3 text-sm leading-relaxed text-white/75">
          <p className="mono-label text-gold">Contact</p>
          <p>IronRoot Ingredients — a DBA of IronRoot Consulting LLC</p>
          <p>5052 Pope John Paul II Boulevard, Suite 108-23, Ave Maria, Florida 34142</p>
          <p>
            <a href="tel:2393414766" className="hover:text-gold">
              239-341-4766
            </a>
          </p>
          <p className="break-all">
            <a href="mailto:Andrew@IronRootIngredients.com" className="hover:text-gold">
              Andrew@IronRootIngredients.com
            </a>
          </p>
        </div>
      </div>

      <div className="shell mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-white/50">© 2026 IronRoot Ingredients. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy-policy" className="text-xs text-white/50 hover:text-gold">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="text-xs text-white/50 hover:text-gold">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

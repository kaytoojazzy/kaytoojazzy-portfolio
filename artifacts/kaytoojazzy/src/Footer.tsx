import { motion } from "framer-motion";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

function SaxIcon() {
  return (
    <svg width="28" height="42" viewBox="0 0 28 42" fill="none">
      <path d="M20 4c0 0 4 2 5 7c1 4 0 9-4 13L12 31L8 37c-2 3-2 6 0 8c2 2 5 3 7 1" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M12 24c0 0-8 1-10-4s0-10 4-10c3 0 5 2 6 4" stroke="#c9a84c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="19" cy="4" r="3" fill="#c9a84c" />
      <circle cx="15" cy="38" r="4" fill="#c9a84c" />
    </svg>
  );
}

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative pt-20 pb-8 border-t"
      style={{ borderColor: "rgba(201,168,76,0.12)", background: "rgba(8,6,3,0.9)" }}
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SaxIcon />
              <div>
                <p
                  className="text-xl font-serif font-bold tracking-widest"
                  style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}
                >
                  KayTooJazzy
                </p>
                <p className="text-xs tracking-widest" style={{ color: "rgba(201,168,76,0.5)" }}>
                  By Precy Kays
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(240,220,180,0.45)" }}>
              Professional saxophone entertainment for weddings, corporate events, lounges, and private occasions across Nairobi and beyond.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: "rgba(201,168,76,0.7)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm transition-all hover:opacity-100"
                    style={{ color: "rgba(240,220,180,0.5)" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#c9a84c";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "rgba(240,220,180,0.5)";
                    }}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: "rgba(201,168,76,0.7)" }}
            >
              Contact
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "rgba(240,220,180,0.5)" }}>
              <li>
                <a href="tel:+254705448294" className="hover:text-yellow-500 transition-colors">
                  +254 705 448 294
                </a>
              </li>
              <li>
                <a href="mailto:kaysprecy@gmail.com" className="hover:text-yellow-500 transition-colors">
                  kaysprecy@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/_.kaytoojazzy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-500 transition-colors"
                >
                  @_.kaytoojazzy
                </a>
              </li>
              <li>Nairobi, Kenya</li>
            </ul>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {/* Instagram */}
              <a
                href="https://instagram.com/_.kaytoojazzy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:scale-110 hover:border-yellow-500"
                style={{
                  borderColor: "rgba(201,168,76,0.25)",
                  color: "rgba(201,168,76,0.6)",
                }}
                data-testid="footer-instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/254705448294"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:scale-110 hover:border-green-500"
                style={{
                  borderColor: "rgba(201,168,76,0.25)",
                  color: "rgba(201,168,76,0.6)",
                }}
                data-testid="footer-whatsapp"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              {/* YouTube placeholder */}
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:scale-110 hover:border-red-500"
                style={{
                  borderColor: "rgba(201,168,76,0.25)",
                  color: "rgba(201,168,76,0.6)",
                }}
                data-testid="footer-youtube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "rgba(240,220,180,0.3)" }}>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p>&copy; 2025 KayTooJazzy. All rights reserved.</p>
            <span className="hidden sm:inline" style={{ color: "rgba(201,168,76,0.2)" }}>·</span>
            <a
              href="https://kaytoojazzy.replit.app"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-yellow-500"
              style={{ color: "rgba(201,168,76,0.45)" }}
              data-testid="footer-website-link"
            >
              kaytoojazzy.replit.app
            </a>
          </div>
          <p className="font-serif italic" style={{ color: "rgba(201,168,76,0.4)" }}>
            &ldquo;Where Smooth Jazz Meets Soul&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-xl border-b"
            : "py-6"
        }`}
        style={{
          background: scrolled ? "rgba(10,8,5,0.9)" : "transparent",
          borderColor: scrolled ? "rgba(201,168,76,0.15)" : "transparent",
        }}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xl md:text-2xl font-serif font-bold tracking-widest"
            style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}
            data-testid="nav-logo"
          >
            KayTooJazzy
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm tracking-widest uppercase transition-all duration-300 hover:opacity-100"
                style={{
                  color: "rgba(240,220,180,0.65)",
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.12em",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#c9a84c";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "rgba(240,220,180,0.65)";
                }}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="px-5 py-2 text-xs tracking-widest uppercase font-medium border transition-all duration-300"
              style={{
                color: "#0a0805",
                background: "linear-gradient(135deg, #c9a84c, #f0c040)",
                borderColor: "#c9a84c",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.15em",
              }}
              data-testid="nav-book-btn"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            style={{ color: "#c9a84c" }}
            data-testid="nav-menu-toggle"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 flex flex-col items-center justify-center"
            style={{ background: "rgba(10,8,5,0.97)", backdropFilter: "blur(20px)" }}
            data-testid="mobile-menu"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6"
              style={{ color: "#c9a84c" }}
            >
              <X size={28} />
            </button>

            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-2xl font-serif tracking-widest"
                  style={{ color: "rgba(240,220,180,0.8)", fontFamily: "'Playfair Display', serif" }}
                  data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                onClick={() => scrollTo("#contact")}
                className="mt-4 px-8 py-3 text-sm tracking-widest uppercase"
                style={{
                  color: "#0a0805",
                  background: "linear-gradient(135deg, #c9a84c, #f0c040)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

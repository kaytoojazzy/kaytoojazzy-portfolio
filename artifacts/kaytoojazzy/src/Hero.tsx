import { motion } from "framer-motion";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1920&q=80&fit=crop"
          alt="Jazz performance background"
          className="w-full h-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,8,5,0.7) 0%, rgba(10,8,5,0.4) 40%, rgba(10,8,5,0.85) 100%)",
          }}
        />
        {/* Radial gold glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(201,168,76,0.08) 0%, transparent 65%)",
          }}
        />
      </div>

      {/* Floating saxophone SVG */}
      <div className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 z-10 opacity-20 md:opacity-40 hidden sm:block">
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 3, -1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="animate-pulse-gold"
        >
          <svg
            width="120"
            height="200"
            viewBox="0 0 120 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M85 12C85 12 100 18 104 34C108 48 104 68 90 80L62 108L46 132C40 144 40 158 46 168C52 178 64 182 74 176"
              stroke="#c9a84c"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M62 108C62 108 32 112 26 96C20 80 30 68 42 68C52 68 58 76 60 84"
              stroke="#c9a84c"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="82" cy="12" r="10" fill="#c9a84c" />
            <circle cx="74" cy="176" r="13" fill="#c9a84c" />
            <circle cx="40" cy="88" r="6" fill="rgba(201,168,76,0.6)" />
            <circle cx="58" cy="100" r="5" fill="rgba(201,168,76,0.6)" />
            <circle cx="46" cy="112" r="5" fill="rgba(201,168,76,0.6)" />
            <circle cx="38" cy="100" r="4" fill="rgba(201,168,76,0.4)" />
          </svg>
        </motion.div>
      </div>

      {/* Musical notes floating */}
      {[
        { x: "15%", y: "25%", delay: 0, size: 20 },
        { x: "80%", y: "15%", delay: 1.5, size: 14 },
        { x: "10%", y: "70%", delay: 0.8, size: 16 },
        { x: "70%", y: "80%", delay: 2.2, size: 12 },
      ].map((note, i) => (
        <motion.div
          key={i}
          className="absolute z-10 pointer-events-none hidden md:block"
          style={{ left: note.x, top: note.y }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: 5 + i,
            delay: note.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width={note.size}
            height={note.size * 1.4}
            viewBox="0 0 14 20"
            fill="#c9a84c"
          >
            <path d="M5 16V2l8-2v3L8 4v12a3 3 0 1 1-3 0z" />
          </svg>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xs md:text-sm tracking-[0.5em] uppercase mb-6"
          style={{ color: "#c9a84c" }}
        >
          Professional Saxophone Entertainment
        </motion.p>

        {/* Artist Name */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-light tracking-wide mb-3"
          style={{
            color: "rgba(240,220,180,0.9)",
            fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
          }}
        >
          Precy Kays
        </motion.h2>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight mb-8"
          style={{
            background: "linear-gradient(135deg, #c9a84c 0%, #f0c040 40%, #d4a84b 70%, #c9a84c 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontFamily: "'Playfair Display', serif",
            textShadow: "none",
            filter: "drop-shadow(0 0 40px rgba(201,168,76,0.3))",
          }}
        >
          KayTooJazzy
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="section-divider mx-auto mb-6"
          style={{ maxWidth: "320px" }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-xl md:text-2xl font-serif italic mb-14"
          style={{
            color: "rgba(240,220,180,0.7)",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          &ldquo;Where Smooth Jazz Meets Soul&rdquo;
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full sm:w-auto px-10 py-4 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #f0c040)",
              color: "#0a0805",
              letterSpacing: "0.2em",
            }}
            data-testid="hero-book-btn"
          >
            Book Now
          </button>
          <button
            onClick={() => scrollTo("#music")}
            className="w-full sm:w-auto px-10 py-4 text-sm tracking-[0.2em] uppercase font-medium border transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{
              color: "#c9a84c",
              borderColor: "rgba(201,168,76,0.5)",
              background: "rgba(201,168,76,0.05)",
              backdropFilter: "blur(8px)",
              letterSpacing: "0.2em",
            }}
            data-testid="hero-listen-btn"
          >
            Listen to Music
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <p
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: "rgba(201,168,76,0.5)" }}
        >
          Scroll
        </p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)" }}
        />
      </motion.div>
    </section>
  );
}

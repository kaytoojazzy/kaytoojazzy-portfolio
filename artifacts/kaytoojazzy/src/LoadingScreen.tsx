import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  isLoading: boolean;
}

export default function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#0a0805" }}
          data-testid="loading-screen"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, rgba(201,168,76,0.4) 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />
          </div>

          {/* Saxophone SVG */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "backOut" }}
            className="animate-pulse-gold mb-10 relative z-10"
          >
            <svg width="80" height="120" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M55 8C55 8 65 12 68 22C70 30 68 42 60 50L40 70L30 85C26 92 26 100 30 106C34 112 42 114 48 110"
                stroke="#c9a84c"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M40 70C40 70 20 72 16 62C12 52 18 44 26 44C32 44 36 48 38 52"
                stroke="#c9a84c"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="52" cy="8" r="6" fill="#c9a84c" />
              <circle cx="48" cy="110" r="8" fill="#c9a84c" />
              <circle cx="26" cy="56" r="4" fill="rgba(201,168,76,0.5)" />
              <circle cx="38" cy="64" r="3" fill="rgba(201,168,76,0.5)" />
              <circle cx="30" cy="70" r="3" fill="rgba(201,168,76,0.5)" />
            </svg>
          </motion.div>

          {/* Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative z-10 text-center"
          >
            <h1
              className="text-5xl md:text-7xl font-serif font-bold tracking-wider mb-3"
              style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}
            >
              KayTooJazzy
            </h1>
            <p
              className="text-sm tracking-[0.4em] uppercase"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              By Precy Kays
            </p>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 relative z-10"
          >
            <div className="h-px bg-white/10 w-full">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                className="h-full"
                style={{ background: "linear-gradient(90deg, #c9a84c, #f0c040)" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

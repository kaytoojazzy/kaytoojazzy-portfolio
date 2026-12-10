import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useContentStore, GalleryImage } from "@/hooks/useContentStore";

export default function Gallery() {
  const { gallery } = useContentStore();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-28 relative" ref={ref} data-testid="gallery-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(201,168,76,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#c9a84c" }}>
            Visual Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{
              color: "rgba(240,220,180,0.95)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Gallery
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {gallery.length === 0 ? (
          <div
            className="text-center py-20 rounded-sm"
            style={{
              border: "1px dashed rgba(201,168,76,0.15)",
              color: "rgba(240,220,180,0.35)",
            }}
          >
            <p className="text-sm">No photos yet — add some from the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {gallery.map((img, i) => {
              const isWide = i === 0 || i === 4;
              return (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.07 }}
                  className={`relative overflow-hidden rounded-sm aspect-square cursor-pointer group ${isWide ? "col-span-2" : ""}`}
                  onClick={() => setLightbox(img)}
                  data-testid={`gallery-img-${img.id}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "0.3";
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center"
                    style={{ background: "rgba(10,8,5,0.6)" }}
                  >
                    <ZoomIn
                      size={28}
                      style={{
                        color: "#c9a84c",
                        filter: "drop-shadow(0 0 12px rgba(201,168,76,0.6))",
                      }}
                    />
                  </div>
                  <div
                    className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ borderColor: "rgba(201,168,76,0.4)" }}
                  />
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}
            onClick={() => setLightbox(null)}
            data-testid="gallery-lightbox"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 p-2"
              style={{ color: "#c9a84c" }}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

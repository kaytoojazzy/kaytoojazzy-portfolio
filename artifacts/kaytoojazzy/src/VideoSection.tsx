import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, X, Video as VideoIcon } from "lucide-react";
import { useContentStore } from "@/hooks/useContentStore";

const STORAGE_BASE = "/api/storage";

export default function VideoSection() {
  const { videos } = useContentStore();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState<string | null>(null);

  if (videos.length === 0) return null;

  const activeVideo = videos.find((v) => v.id === active);

  return (
    <section id="videos" className="py-28 relative" ref={ref} data-testid="video-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 70% 40%, rgba(201,168,76,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#c9a84c" }}>
            Watch
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            Videos
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative cursor-pointer rounded-sm overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.12)",
                aspectRatio: "16/9",
              }}
              onClick={() => setActive(video.id)}
              data-testid={`video-card-${video.id}`}
            >
              {/* Thumbnail via video element poster frame */}
              <video
                src={`${STORAGE_BASE}${video.videoPath}`}
                className="w-full h-full object-cover"
                preload="metadata"
                muted
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: "rgba(10,8,5,0.75)" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
                  style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)" }}
                >
                  <Play size={22} fill="#0a0805" color="#0a0805" />
                </div>
                <p
                  className="text-sm font-serif text-center px-4 font-semibold"
                  style={{ color: "rgba(240,220,180,0.9)" }}
                >
                  {video.title}
                </p>
              </div>

              {/* Always-visible title bar */}
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3"
                style={{ background: "linear-gradient(to top, rgba(10,8,5,0.9), transparent)" }}
              >
                <p className="text-sm font-serif font-semibold truncate" style={{ color: "rgba(240,220,180,0.9)" }}>
                  {video.title}
                </p>
                {video.description && (
                  <p className="text-xs truncate mt-0.5" style={{ color: "rgba(240,220,180,0.4)" }}>
                    {video.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox player */}
      <AnimatePresence>
        {active && activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(5,3,1,0.92)", backdropFilter: "blur(12px)" }}
            onClick={() => setActive(null)}
            data-testid="video-lightbox"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute -top-10 right-0 flex items-center gap-2 text-sm transition-all hover:opacity-70"
                style={{ color: "rgba(240,220,180,0.6)" }}
              >
                <X size={16} />
                Close
              </button>

              <div className="rounded-sm overflow-hidden" style={{ border: "1px solid rgba(201,168,76,0.2)" }}>
                <video
                  src={`${STORAGE_BASE}${activeVideo.videoPath}`}
                  controls
                  autoPlay
                  className="w-full"
                  style={{ maxHeight: "70vh", background: "#000" }}
                />
              </div>

              <div className="mt-4">
                <h3 className="font-serif text-xl font-semibold" style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}>
                  {activeVideo.title}
                </h3>
                {activeVideo.description && (
                  <p className="text-sm mt-1" style={{ color: "rgba(240,220,180,0.45)" }}>
                    {activeVideo.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

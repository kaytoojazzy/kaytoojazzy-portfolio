import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Music, Award, Mic2, Globe } from "lucide-react";

const stats = [
  { icon: Music, value: "5+", label: "Years Performing" },
  { icon: Mic2, value: "200+", label: "Live Events" },
  { icon: Award, value: "10+", label: "Genres Mastered" },
  { icon: Globe, value: "3+", label: "Countries" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 relative overflow-hidden" ref={ref} data-testid="about-section">
      {/* Ambient bg */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-sm overflow-hidden aspect-[3/4] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80&fit=crop"
                alt="Precy Kays — Saxophonist"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(10,8,5,0.7) 0%, transparent 60%)",
                }}
              />
            </div>
            {/* Gold frame accent */}
            <div
              className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border pointer-events-none"
              style={{ borderColor: "rgba(201,168,76,0.25)" }}
            />
            <div
              className="absolute -top-4 -left-4 w-1/2 h-1/2 border pointer-events-none"
              style={{ borderColor: "rgba(201,168,76,0.15)" }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          >
            <p
              className="text-xs tracking-[0.4em] uppercase mb-4"
              style={{ color: "#c9a84c" }}
            >
              About The Artist
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight"
              style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
            >
              The Soul Behind <br />
              <em className="font-light" style={{ color: "#c9a84c" }}>the Saxophone</em>
            </h2>

            <div className="section-divider mb-8" style={{ maxWidth: "120px" }} />

            <div
              className="space-y-5 text-base leading-relaxed"
              style={{ color: "rgba(240,220,180,0.65)" }}
            >
              <p>
                Precy Kays is a gifted Kenyan jazz saxophonist whose music transcends mere performance —
                it creates moments. With a rich, velvety tone and an intuitive feel for melody and
                rhythm, Precy has become one of Nairobi&apos;s most sought-after live entertainment
                artists.
              </p>
              <p>
                Under the brand name <span style={{ color: "#c9a84c" }}>KayTooJazzy</span>, Precy
                brings smooth jazz, soul, and contemporary R&amp;B to weddings, corporate events,
                intimate lounge nights, and private gatherings across Kenya and beyond. Every
                performance is more than music — it is an emotional experience carefully crafted for
                the occasion.
              </p>
              <p>
                Trained with discipline and guided by passion, Precy&apos;s saxophone speaks where
                words fall short. Whether setting the mood at a romantic dinner or energising a
                corporate gala, the sound is always unmistakably KayTooJazzy — warm, soulful, and
                alive.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <stat.icon
                    size={20}
                    className="mx-auto mb-2"
                    style={{ color: "#c9a84c" }}
                  />
                  <div
                    className="text-2xl font-serif font-bold"
                    style={{ color: "#c9a84c" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs tracking-wider mt-1"
                    style={{ color: "rgba(240,220,180,0.45)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

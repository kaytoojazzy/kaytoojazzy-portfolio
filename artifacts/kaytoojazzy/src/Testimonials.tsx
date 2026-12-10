import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useContentStore } from "@/hooks/useContentStore";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: Math.min(5, Math.max(1, count)) }).map((_, i) => (
        <Star key={i} size={14} fill="#c9a84c" style={{ color: "#c9a84c" }} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { testimonials } = useContentStore();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-28 relative" ref={ref} data-testid="testimonials-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 60%)",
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
            Kind Words
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            What Clients Say
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center py-20 rounded-sm"
            style={{ border: "1px dashed rgba(201,168,76,0.12)", color: "rgba(240,220,180,0.3)" }}
          >
            <Quote size={40} className="mx-auto mb-4 opacity-20" />
            <p className="text-base font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
              No reviews yet
            </p>
            <p className="text-xs mt-2" style={{ color: "rgba(240,220,180,0.2)" }}>
              Add client testimonials from the admin panel
            </p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="glass-card rounded-sm p-7 relative"
                style={{ borderColor: "rgba(201,168,76,0.12)" }}
                data-testid={`testimonial-card-${t.id}`}
              >
                <div className="absolute top-6 right-7 opacity-10" style={{ color: "#c9a84c" }}>
                  <Quote size={48} fill="currentColor" />
                </div>
                <Stars count={t.rating} />
                <p
                  className="mt-5 mb-6 text-base leading-relaxed font-serif italic"
                  style={{ color: "rgba(240,220,180,0.75)", fontFamily: "'Playfair Display', serif" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="w-12 h-px mb-5" style={{ background: "rgba(201,168,76,0.3)" }} />
                <div>
                  <p className="font-semibold" style={{ color: "rgba(240,220,180,0.9)" }}>{t.name}</p>
                  <p className="text-xs tracking-wider mt-0.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                    {t.occasion}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

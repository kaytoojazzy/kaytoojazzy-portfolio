import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, Clock, Star } from "lucide-react";
import { useContentStore } from "@/hooks/useContentStore";

export default function Events() {
  const { venues } = useContentStore();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="events" className="py-28 relative" ref={ref} data-testid="events-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 20% 60%, rgba(201,168,76,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#c9a84c" }}>
            Upcoming
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            Events & Schedule
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {venues.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center py-20 rounded-sm"
            style={{ border: "1px dashed rgba(201,168,76,0.12)", color: "rgba(240,220,180,0.3)" }}
          >
            <Calendar size={40} className="mx-auto mb-4 opacity-20" />
            <p className="text-base font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
              No upcoming events scheduled
            </p>
            <p className="text-xs mt-2" style={{ color: "rgba(240,220,180,0.2)" }}>
              Check back soon or reach out via WhatsApp to book a performance
            </p>
          </motion.div>
        ) : (
          <div className="space-y-5">
            {venues.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="glass-card rounded-sm overflow-hidden"
                style={{
                  borderColor: event.featured ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.12)",
                }}
                data-testid={`event-card-${event.id}`}
              >
                {event.featured && (
                  <div
                    className="px-6 py-1.5 text-xs tracking-widest uppercase text-center flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)",
                      color: "#c9a84c",
                      borderBottom: "1px solid rgba(201,168,76,0.15)",
                    }}
                  >
                    <Star size={10} fill="currentColor" />
                    Featured Performance
                    <Star size={10} fill="currentColor" />
                  </div>
                )}

                <div className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
                  {/* Date block */}
                  <div
                    className="flex-shrink-0 w-16 h-16 flex flex-col items-center justify-center rounded-sm border text-center"
                    style={{
                      borderColor: "rgba(201,168,76,0.3)",
                      background: "rgba(201,168,76,0.06)",
                    }}
                  >
                    <span className="text-2xl font-serif font-bold leading-none" style={{ color: "#c9a84c" }}>
                      {event.dateDisplay.split(" ")[1]?.replace(",", "") ?? "—"}
                    </span>
                    <span className="text-xs tracking-widest uppercase mt-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                      {event.dateDisplay.split(" ")[0]?.slice(0, 3) ?? ""}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span
                        className="text-xs px-2 py-0.5 border tracking-wider"
                        style={{
                          color: "#c9a84c",
                          borderColor: "rgba(201,168,76,0.25)",
                          background: "rgba(201,168,76,0.05)",
                        }}
                      >
                        {event.type}
                      </span>
                    </div>
                    <h3
                      className="text-xl font-serif font-semibold mb-2"
                      style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
                    >
                      {event.title}
                    </h3>
                    <p className="text-base font-medium mb-2" style={{ color: "rgba(240,220,180,0.7)" }}>
                      {event.venue}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm" style={{ color: "rgba(240,220,180,0.45)" }}>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} style={{ color: "#c9a84c" }} />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} style={{ color: "#c9a84c" }} />
                        {event.location}
                      </span>
                    </div>
                    {event.notes && (
                      <p className="text-xs mt-2" style={{ color: "rgba(240,220,180,0.35)" }}>
                        {event.notes}
                      </p>
                    )}
                  </div>

                  {/* CTA */}
                  <a
                    href="https://wa.me/254705448294"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center gap-2 px-6 py-2.5 border text-sm tracking-wider uppercase transition-all hover:opacity-80 hover:scale-105"
                    style={{
                      color: "#c9a84c",
                      borderColor: "rgba(201,168,76,0.35)",
                      background: "rgba(201,168,76,0.05)",
                      letterSpacing: "0.12em",
                    }}
                    data-testid={`event-tickets-${event.id}`}
                  >
                    <Calendar size={14} />
                    Reserve
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

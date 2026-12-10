import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Briefcase, Music, Cake, Coffee, Mic, Lock } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Weddings",
    description:
      "Set the perfect romantic ambiance for your special day. From the ceremony to reception, live saxophone transforms every moment into a memory.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description:
      "Elevate your brand experience with sophisticated live jazz. Perfect for product launches, galas, and executive dinners.",
  },
  {
    icon: Music,
    title: "Lounge Performances",
    description:
      "Create an unforgettable atmosphere at your restaurant, hotel, or lounge with smooth, continuous live saxophone entertainment.",
  },
  {
    icon: Cake,
    title: "Birthday Parties",
    description:
      "Make every milestone extraordinary. A live saxophonist turns a birthday celebration into a premium, cinematic experience.",
  },
  {
    icon: Coffee,
    title: "Romantic Dinners",
    description:
      "The most intimate evenings deserve the most soulful music. Set the mood with velvety saxophone melodies tailored to your evening.",
  },
  {
    icon: Mic,
    title: "Live Jazz Sessions",
    description:
      "Full jazz ensemble or solo performances — authentic, improvised, and electrifying. Bring the jazz club experience to any venue.",
  },
  {
    icon: Lock,
    title: "Private Events",
    description:
      "Exclusive, discreet, and professional. For high-profile gatherings, private parties, and bespoke occasions requiring world-class entertainment.",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-28 relative" ref={ref} data-testid="services-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(201,168,76,0.04) 0%, transparent 60%)",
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
            What I Offer
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            Services
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="glass-card rounded-sm p-7 group hover:border-opacity-60 transition-all duration-500 cursor-default"
              style={{
                borderColor: "rgba(201,168,76,0.12)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.35)";
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.12)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
              }}
              data-testid={`service-card-${service.title.toLowerCase().replace(/ /g, "-")}`}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                <service.icon size={22} style={{ color: "#c9a84c" }} />
              </div>

              <h3
                className="text-lg font-serif font-semibold mb-3"
                style={{ color: "rgba(240,220,180,0.92)", fontFamily: "'Playfair Display', serif" }}
              >
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(240,220,180,0.5)" }}>
                {service.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="mt-6 h-px w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

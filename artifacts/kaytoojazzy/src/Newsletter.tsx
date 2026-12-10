import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Newsletter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({
      title: "Subscribed!",
      description: "You'll receive updates on upcoming performances and releases.",
    });
    setEmail("");
  };

  return (
    <section id="newsletter" className="py-24 relative" ref={ref} data-testid="newsletter-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.04) 50%, transparent)",
        }}
      />

      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-8 mx-auto"
            style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="22,6 12,13 2,6" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#c9a84c" }}>
            Stay in the Loop
          </p>
          <h2
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            Join the Inner Circle
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(240,220,180,0.5)" }}>
            Be the first to know about upcoming performances, new music releases, and exclusive behind-the-scenes moments from KayTooJazzy.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 px-5 py-3.5 text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "rgba(240,220,180,0.9)",
                }}
                data-testid="newsletter-email"
              />
              <button
                type="submit"
                className="px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-medium flex-shrink-0 transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #f0c040)",
                  color: "#0a0805",
                }}
                data-testid="newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
              style={{ color: "#c9a84c" }}
            >
              <p className="text-lg font-serif">Thank you for subscribing.</p>
              <p className="text-sm mt-1" style={{ color: "rgba(240,220,180,0.5)" }}>
                Expect smooth jazz updates in your inbox.
              </p>
            </motion.div>
          )}

          <p className="text-xs mt-4" style={{ color: "rgba(240,220,180,0.25)" }}>
            No spam, ever. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

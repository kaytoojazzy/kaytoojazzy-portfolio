import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, Instagram, MessageCircle } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  eventType: z.string().min(1, "Please select an event type"),
  eventDate: z.string().min(1, "Please enter an event date"),
  message: z.string().min(10, "Please tell us more about your event"),
});

type BookingForm = z.infer<typeof bookingSchema>;

const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Lounge Performance",
  "Birthday Party",
  "Romantic Dinner",
  "Live Jazz Session",
  "Private Event",
  "Other",
];

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    value: "+254 705 448 294",
    href: "tel:+254705448294",
  },
  {
    icon: Mail,
    label: "Email",
    value: "kaysprecy@gmail.com",
    href: "mailto:kaysprecy@gmail.com",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@_.kaytoojazzy",
    href: "https://instagram.com/_.kaytoojazzy",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+254 705 448 294",
    href: "https://wa.me/254705448294",
  },
];

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { toast } = useToast();

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      message: "",
    },
  });

  const onSubmit = (data: BookingForm) => {
    const msg = `Hi KayTooJazzy! I'd like to book a performance.%0A%0AName: ${encodeURIComponent(data.name)}%0AEmail: ${encodeURIComponent(data.email)}%0APhone: ${encodeURIComponent(data.phone)}%0AEvent Type: ${encodeURIComponent(data.eventType)}%0AEvent Date: ${encodeURIComponent(data.eventDate)}%0AMessage: ${encodeURIComponent(data.message)}`;
    window.open(`https://wa.me/254705448294?text=${msg}`, "_blank");
    toast({
      title: "Booking Request Sent",
      description: "We'll get back to you within 24 hours.",
    });
    form.reset();
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.2)",
    color: "rgba(240,220,180,0.9)",
    borderRadius: "2px",
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref} data-testid="contact-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 65%)",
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
            Get In Touch
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}
          >
            Book a Performance
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3
                className="text-2xl font-serif font-semibold mb-3"
                style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}
              >
                Let&apos;s Create Something Beautiful
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(240,220,180,0.55)" }}>
                Whether you are planning an intimate dinner or a grand celebration, KayTooJazzy is ready to bring the soul of live jazz to your special moment. Reach out and let&apos;s discuss how music can elevate your event.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {contactItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-4 p-4 rounded-sm transition-all hover:opacity-90 group"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(201,168,76,0.1)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.1)";
                  }}
                  data-testid={`contact-${item.label.toLowerCase()}`}
                >
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <item.icon size={16} style={{ color: "#c9a84c" }} />
                  </div>
                  <div>
                    <p className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.5)" }}>
                      {item.label}
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: "rgba(240,220,180,0.8)" }}>
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/254705448294"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-sm text-sm tracking-widest uppercase font-medium transition-all hover:opacity-90 hover:scale-105 mt-4"
              style={{ background: "#25D366", color: "#fff" }}
              data-testid="whatsapp-book-btn"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 glass-card rounded-sm p-8"
            style={{ borderColor: "rgba(201,168,76,0.15)" }}
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="booking-form">
                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            style={inputStyle}
                            className="w-full px-4 py-3 text-sm outline-none focus:border-yellow-600 transition-colors"
                            placeholder="Your full name"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                          Email
                        </FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            type="email"
                            style={inputStyle}
                            className="w-full px-4 py-3 text-sm outline-none focus:border-yellow-600 transition-colors"
                            placeholder="your@email.com"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                          Phone
                        </FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            style={inputStyle}
                            className="w-full px-4 py-3 text-sm outline-none focus:border-yellow-600 transition-colors"
                            placeholder="+254..."
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="eventDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                          Event Date
                        </FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            type="date"
                            style={inputStyle}
                            className="w-full px-4 py-3 text-sm outline-none focus:border-yellow-600 transition-colors"
                            data-testid="input-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="eventType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                        Event Type
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger
                            style={{
                              ...inputStyle,
                              padding: "0 16px",
                              height: "46px",
                            }}
                            data-testid="select-event-type"
                          >
                            <SelectValue placeholder="Select event type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {eventTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.7)" }}>
                        About Your Event
                      </FormLabel>
                      <FormControl>
                        <textarea
                          {...field}
                          rows={4}
                          style={inputStyle}
                          className="w-full px-4 py-3 text-sm outline-none focus:border-yellow-600 transition-colors resize-none"
                          placeholder="Tell us about your event, venue, expected guests, and any special requirements..."
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  className="w-full py-4 text-sm tracking-[0.2em] uppercase font-medium transition-all hover:opacity-90 hover:scale-[1.01]"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #f0c040)",
                    color: "#0a0805",
                    letterSpacing: "0.2em",
                  }}
                  data-testid="submit-booking"
                >
                  Send Booking Request
                </button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

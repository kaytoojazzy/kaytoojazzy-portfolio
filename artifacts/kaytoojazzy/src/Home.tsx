import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MusicPlayer from "@/components/MusicPlayer";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import VideoSection from "@/components/VideoSection";
import Events from "@/components/Events";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={loading} />
      <div className="min-h-screen" style={{ background: "#0a0805" }}>
        <Navbar />
        <main>
          <Hero />
          {/* Section dividers */}
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <MusicPlayer />
          <div className="section-divider" />
          <Services />
          <div className="section-divider" />
          <Gallery />
          <div className="section-divider" />
          <VideoSection />
          <div className="section-divider" />
          <Events />
          <div className="section-divider" />
          <Testimonials />
          <div className="section-divider" />
          <Booking />
          <div className="section-divider" />
          <Newsletter />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}

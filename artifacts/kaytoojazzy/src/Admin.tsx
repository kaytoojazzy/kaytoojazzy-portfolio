import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContentStore, Track, GalleryImage, Video, Venue, Testimonial, DEFAULT_TRACKS, DEFAULT_GALLERY, DEFAULT_TESTIMONIALS } from "@/hooks/useContentStore";
import { Trash2, Music, Image, LogOut, Eye, RotateCcw, Lock, Video as VideoIcon, MapPin, Calendar, Clock, Star, Upload, CheckCircle, AlertCircle, Loader2, Plus, Save, ChevronDown, ChevronUp } from "lucide-react";
import { useUpload } from "@workspace/object-storage-web";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import AudioUpload from "@/components/AudioUpload";
import GalleryImageUpload from "@/components/GalleryImageUpload";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (res.ok) {
        const { token } = await res.json() as { token: string };
        sessionStorage.setItem("ktj_token", token);
        onLogin();
      } else if (res.status === 429) {
        setError("Too many attempts. Try again in 15 minutes.");
        setPw("");
      } else {
        setError("Incorrect password. Try again.");
        setPw("");
      }
    } catch {
      setError("Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#0a0805" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-sm px-6"
      >
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)" }}
          >
            <Lock size={22} style={{ color: "#c9a84c" }} />
          </div>
          <h1
            className="text-3xl font-serif font-bold mb-1"
            style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}
          >
            Admin
          </h1>
          <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(201,168,76,0.4)" }}>
            KayTooJazzy
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label
              className="text-xs tracking-wider uppercase block mb-2"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              Password
            </label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${error ? "rgba(220,60,60,0.6)" : "rgba(201,168,76,0.2)"}`,
                color: "rgba(240,220,180,0.9)",
              }}
              data-testid="admin-password-input"
              autoFocus
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs mt-2"
                  style={{ color: "rgba(220,80,80,0.9)" }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 text-sm tracking-[0.2em] uppercase font-medium transition-all hover:opacity-90 disabled:opacity-60"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #f0c040)",
              color: "#0a0805",
            }}
            data-testid="admin-login-btn"
          >
            {loading ? "Verifying…" : "Enter"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function TrackCard({
  track,
  onRemove,
  onAudioUploaded,
}: {
  track: Track;
  onRemove: () => void;
  onAudioUploaded: (trackId: string, objectPath: string) => void;
}) {
  return (
    <div
      className="p-4 rounded-sm"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(201,168,76,0.12)",
      }}
      data-testid={`admin-track-${track.id}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-sm overflow-hidden flex-shrink-0">
          <img
            src={track.cover}
            alt={track.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80&fit=crop";
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-semibold truncate" style={{ color: "rgba(240,220,180,0.9)" }}>
            {track.title}
          </p>
          <p className="text-xs truncate" style={{ color: "rgba(240,220,180,0.4)" }}>
            {track.artist} · {track.genre} · {track.duration}
          </p>
        </div>
        <button
          onClick={onRemove}
          className="p-2 rounded-sm transition-all hover:opacity-80 flex-shrink-0"
          style={{ color: "rgba(220,80,80,0.7)", background: "rgba(220,80,80,0.08)" }}
          data-testid={`remove-track-${track.id}`}
        >
          <Trash2 size={15} />
        </button>
      </div>
      <AudioUpload
        trackId={track.id}
        trackTitle={track.title}
        currentAudioPath={track.audioPath}
        onUploaded={onAudioUploaded}
      />
    </div>
  );
}

function AddTrackForm({ onAdd }: { onAdd: (t: Track) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    artist: "Precy Kays",
    genre: "Smooth Jazz",
    duration: "",
    cover: "",
  });

  const handle = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.duration) return;
    onAdd({ ...form, id: generateId() });
    setForm({ title: "", artist: "Precy Kays", genre: "Smooth Jazz", duration: "", cover: "" });
    setOpen(false);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.18)",
    color: "rgba(240,220,180,0.9)",
    padding: "10px 14px",
    fontSize: "0.85rem",
    width: "100%",
    outline: "none",
  };

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-90"
        style={{
          background: "linear-gradient(135deg, #c9a84c, #f0c040)",
          color: "#0a0805",
        }}
        data-testid="add-track-btn"
      >
        <Plus size={14} />
        Add Track
      </button>

      <AnimatePresence>
        {open && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={submit}
            className="mt-4 p-5 rounded-sm space-y-3"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(201,168,76,0.15)",
            }}
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                  Track Title *
                </label>
                <input
                  style={inputStyle}
                  value={form.title}
                  onChange={(e) => handle("title", e.target.value)}
                  placeholder="e.g. Midnight Soul"
                  required
                  data-testid="new-track-title"
                />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                  Artist
                </label>
                <input
                  style={inputStyle}
                  value={form.artist}
                  onChange={(e) => handle("artist", e.target.value)}
                  placeholder="Precy Kays"
                  data-testid="new-track-artist"
                />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                  Genre
                </label>
                <input
                  style={inputStyle}
                  value={form.genre}
                  onChange={(e) => handle("genre", e.target.value)}
                  placeholder="Smooth Jazz"
                  data-testid="new-track-genre"
                />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                  Duration *
                </label>
                <input
                  style={inputStyle}
                  value={form.duration}
                  onChange={(e) => handle("duration", e.target.value)}
                  placeholder="e.g. 4:32"
                  required
                  data-testid="new-track-duration"
                />
              </div>
            </div>
            <div>
              <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.6)" }}>
                Cover Image URL
              </label>
              <input
                style={inputStyle}
                value={form.cover}
                onChange={(e) => handle("cover", e.target.value)}
                placeholder="https://... (leave blank for default)"
                data-testid="new-track-cover"
              />
            </div>
            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase"
                style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c" }}
                data-testid="save-track-btn"
              >
                <Save size={13} />
                Save Track
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 text-xs tracking-widest uppercase"
                style={{ color: "rgba(240,220,180,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function GalleryCard({
  img,
  onRemove,
}: {
  img: GalleryImage;
  onRemove: () => void;
}) {
  return (
    <div className="relative group rounded-sm overflow-hidden aspect-square" data-testid={`admin-gallery-${img.id}`}>
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={(e) => {
          (e.target as HTMLImageElement).style.opacity = "0.3";
        }}
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center"
        style={{ background: "rgba(10,8,5,0.7)" }}
      >
        <button
          onClick={onRemove}
          className="p-3 rounded-full"
          style={{ background: "rgba(220,60,60,0.9)", color: "#fff" }}
          data-testid={`remove-gallery-${img.id}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}


export default function Admin() {
  const [authed, setAuthed] = useState(() => !!sessionStorage.getItem("ktj_token"));
  const [tab, setTab] = useState<"tracks" | "gallery" | "videos" | "venues" | "testimonials">("tracks");
  const { tracks, gallery, videos, venues, testimonials, saveError, addTrack, removeTrack, updateTrackAudio, addGalleryImage, removeGalleryImage, addVideo, removeVideo, addVenue, removeVenue, updateVenue, addTestimonial, removeTestimonial, updateTestimonial, setTestimonials, setTracks, setGallery } =
    useContentStore();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const logout = () => {
    sessionStorage.removeItem("ktj_token");
    setAuthed(false);
  };

  const resetTracks = () => {
    setTracks(DEFAULT_TRACKS);
    toast({ title: "Tracks reset to defaults" });
  };

  const resetGallery = () => {
    setGallery(DEFAULT_GALLERY);
    toast({ title: "Gallery reset to defaults" });
  };

  if (!authed) {
    return <LoginGate onLogin={() => setAuthed(true)} />;
  }

  const tabs = [
    { id: "tracks" as const, label: "Music Tracks", icon: Music },
    { id: "gallery" as const, label: "Gallery", icon: Image },
    { id: "videos" as const, label: "Videos", icon: VideoIcon },
    { id: "venues" as const, label: "Venues", icon: MapPin },
    { id: "testimonials" as const, label: "Reviews", icon: Star },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0805" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 border-b"
        style={{ background: "rgba(10,8,5,0.95)", backdropFilter: "blur(16px)", borderColor: "rgba(201,168,76,0.12)" }}
      >
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/")}
              className="text-xs tracking-widest uppercase"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              ← Site
            </button>
            <div className="h-4 w-px" style={{ background: "rgba(201,168,76,0.15)" }} />
            <h1
              className="font-serif text-lg font-bold"
              style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}
            >
              Admin Panel
            </h1>
            <span className="text-xs tracking-wider" style={{ color: "rgba(240,220,180,0.3)" }}>
              KayTooJazzy
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation("/")}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs border rounded-sm"
              style={{ color: "rgba(240,220,180,0.5)", borderColor: "rgba(201,168,76,0.15)" }}
              data-testid="admin-view-site"
            >
              <Eye size={12} />
              View Site
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs border rounded-sm"
              style={{ color: "rgba(240,220,180,0.5)", borderColor: "rgba(201,168,76,0.15)" }}
              data-testid="admin-logout"
            >
              <LogOut size={12} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {saveError && (
          <div
            className="mb-6 rounded-sm border px-4 py-3 text-sm"
            style={{
              color: "rgba(255,180,180,0.95)",
              background: "rgba(150,30,30,0.12)",
              borderColor: "rgba(220,80,80,0.35)",
            }}
            role="alert"
          >
            Changes are not saved yet: {saveError}. Unfreeze the production database, then try again.
          </div>
        )}
        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-10">
          {[
            { label: "Music Tracks", value: tracks.length },
            { label: "Gallery Photos", value: gallery.length },
            { label: "Videos", value: videos.length },
            { label: "Upcoming Venues", value: venues.length },
            { label: "Reviews", value: testimonials.length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-sm"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.1)" }}
            >
              <p className="text-2xl font-serif font-bold" style={{ color: "#c9a84c" }}>
                {stat.value}
              </p>
              <p className="text-xs tracking-wider uppercase mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b" style={{ borderColor: "rgba(201,168,76,0.1)" }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-2 px-5 py-3 text-sm tracking-wider transition-all"
              style={{
                color: tab === t.id ? "#c9a84c" : "rgba(240,220,180,0.4)",
                borderBottom: tab === t.id ? "2px solid #c9a84c" : "2px solid transparent",
                marginBottom: "-1px",
              }}
              data-testid={`admin-tab-${t.id}`}
            >
              <t.icon size={15} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Tracks Panel */}
        {tab === "tracks" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-xl" style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}>
                  Music Tracks
                </h2>
                <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
                  {tracks.length} track{tracks.length !== 1 ? "s" : ""} — changes appear instantly on the website
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={resetTracks}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs border rounded-sm"
                  style={{ color: "rgba(240,220,180,0.4)", borderColor: "rgba(201,168,76,0.12)" }}
                  data-testid="reset-tracks-btn"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
                <AddTrackForm onAdd={addTrack} />
              </div>
            </div>

            <div className="space-y-3">
              {tracks.length === 0 && (
                <div
                  className="text-center py-16 rounded-sm"
                  style={{ border: "1px dashed rgba(201,168,76,0.15)", color: "rgba(240,220,180,0.3)" }}
                >
                  <Music size={32} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No tracks yet. Add your first track above.</p>
                </div>
              )}
              {tracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  onRemove={() => {
                    removeTrack(track.id);
                    toast({ title: `"${track.title}" removed` });
                  }}
                  onAudioUploaded={(trackId, objectPath) => {
                    updateTrackAudio(trackId, objectPath);
                    toast({ title: "Audio uploaded successfully" });
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Gallery Panel */}
        {tab === "gallery" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-xl" style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}>
                  Gallery Photos
                </h2>
                <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
                  {gallery.length} photo{gallery.length !== 1 ? "s" : ""} — upload or link photos; hover to remove
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={resetGallery}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs border rounded-sm"
                  style={{ color: "rgba(240,220,180,0.4)", borderColor: "rgba(201,168,76,0.12)" }}
                  data-testid="reset-gallery-btn"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
                <GalleryImageUpload onAdd={addGalleryImage} />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {gallery.length === 0 && (
                <div
                  className="col-span-full text-center py-16 rounded-sm"
                  style={{ border: "1px dashed rgba(201,168,76,0.15)", color: "rgba(240,220,180,0.3)" }}
                >
                  <Image size={32} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No photos yet. Add image URLs above.</p>
                </div>
              )}
              {gallery.map((img) => (
                <GalleryCard
                  key={img.id}
                  img={img}
                  onRemove={() => {
                    removeGalleryImage(img.id);
                    toast({ title: "Photo removed" });
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Videos Panel */}
        {tab === "videos" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <VideoPanel
              videos={videos}
              onAdd={(v) => { addVideo(v); toast({ title: "Video added!" }); }}
              onRemove={(id) => { removeVideo(id); toast({ title: "Video removed" }); }}
            />
          </motion.div>
        )}

        {/* Venues Panel */}
        {tab === "venues" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <VenuesPanel
              venues={venues}
              onAdd={(v) => { addVenue(v); toast({ title: "Venue added!" }); }}
              onRemove={(id) => { removeVenue(id); toast({ title: "Venue removed" }); }}
              onUpdate={updateVenue}
            />
          </motion.div>
        )}

        {/* Testimonials Panel */}
        {tab === "testimonials" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <TestimonialsPanel
              testimonials={testimonials}
              onAdd={(t) => { addTestimonial(t); toast({ title: "Review added!" }); }}
              onRemove={(id) => { removeTestimonial(id); toast({ title: "Review removed" }); }}
              onUpdate={updateTestimonial}
              onReset={() => { setTestimonials(DEFAULT_TESTIMONIALS); toast({ title: "Reviews reset to defaults" }); }}
            />
          </motion.div>
        )}

        {/* Footer note */}
        <div
          className="mt-16 pt-6 border-t text-center text-xs"
          style={{ borderColor: "rgba(201,168,76,0.08)", color: "rgba(240,220,180,0.2)" }}
        >
          Changes are saved automatically and reflected on the website immediately.
          Past venues are removed automatically at midnight.
        </div>
      </div>
    </div>
  );
}

/* ─── Testimonials Panel ──────────────────────────────────────────── */

const OCCASIONS = [
  "Wedding Reception",
  "Corporate Gala",
  "Birthday Celebration",
  "Rooftop Dinner",
  "Private Party",
  "Concert",
  "Festival",
  "Anniversary",
  "Graduation Party",
  "Other",
];

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            size={22}
            fill={(hovered || value) >= n ? "#c9a84c" : "none"}
            style={{ color: (hovered || value) >= n ? "#c9a84c" : "rgba(201,168,76,0.25)" }}
          />
        </button>
      ))}
    </div>
  );
}

function TestimonialsPanel({
  testimonials,
  onAdd,
  onRemove,
  onUpdate,
  onReset,
}: {
  testimonials: Testimonial[];
  onAdd: (t: Testimonial) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Testimonial>) => void;
  onReset: () => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const emptyForm = { name: "", occasion: "Wedding Reception", rating: 5, quote: "" };
  const [form, setForm] = useState(emptyForm);

  const handle = (k: keyof typeof form, v: string | number) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.quote) return;
    if (editId) {
      onUpdate(editId, form);
      setEditId(null);
    } else {
      onAdd({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        ...form,
      });
    }
    setForm(emptyForm);
    setShowForm(false);
  };

  const startEdit = (t: Testimonial) => {
    setForm({ name: t.name, occasion: t.occasion, rating: t.rating, quote: t.quote });
    setEditId(t.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.18)",
    color: "rgba(240,220,180,0.9)",
    padding: "10px 14px",
    fontSize: "0.85rem",
    width: "100%",
    outline: "none",
  } as React.CSSProperties;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2
            className="font-serif text-xl"
            style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}
          >
            Client Reviews
          </h2>
          <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
            {testimonials.length} review{testimonials.length !== 1 ? "s" : ""} — shown in the "What Clients Say" section
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-2 text-xs border rounded-sm"
            style={{ color: "rgba(240,220,180,0.4)", borderColor: "rgba(201,168,76,0.12)" }}
            data-testid="reset-testimonials-btn"
          >
            <RotateCcw size={11} />
            Reset
          </button>
          <button
            onClick={() => { setShowForm((s) => !s); setEditId(null); setForm(emptyForm); }}
            className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
            style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)", color: "#0a0805" }}
            data-testid="add-review-btn"
          >
            <Plus size={13} />
            {showForm && !editId ? "Cancel" : "Add Review"}
          </button>
        </div>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            key="review-form"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            onSubmit={submit}
            className="p-5 rounded-sm mb-8 space-y-4"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)" }}
          >
            <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>
              {editId ? "Edit Review" : "New Review"}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
                  Client Name *
                </label>
                <input
                  style={inputStyle}
                  value={form.name}
                  onChange={(e) => handle("name", e.target.value)}
                  placeholder="e.g. Amara Wanjiru"
                  required
                  data-testid="review-name-input"
                />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
                  Occasion
                </label>
                <select
                  value={form.occasion}
                  onChange={(e) => handle("occasion", e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  data-testid="review-occasion-select"
                >
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o} style={{ background: "#0a0805" }}>{o}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs tracking-wider uppercase block mb-2" style={{ color: "rgba(201,168,76,0.5)" }}>
                Star Rating
              </label>
              <StarPicker value={form.rating} onChange={(n) => handle("rating", n)} />
            </div>

            <div>
              <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
                Review / Quote *
              </label>
              <textarea
                value={form.quote}
                onChange={(e) => handle("quote", e.target.value)}
                placeholder="What did the client say about the performance?"
                required
                rows={4}
                style={{ ...inputStyle, resize: "vertical" }}
                data-testid="review-quote-input"
              />
            </div>

            {/* Live preview */}
            {(form.name || form.quote) && (
              <div
                className="p-4 rounded-sm relative overflow-hidden"
                style={{ background: "rgba(201,168,76,0.04)", border: "1px solid rgba(201,168,76,0.12)" }}
              >
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "rgba(201,168,76,0.4)" }}>
                  Preview
                </p>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: form.rating }).map((_, i) => (
                    <Star key={i} size={12} fill="#c9a84c" style={{ color: "#c9a84c" }} />
                  ))}
                </div>
                {form.quote && (
                  <p className="text-sm italic font-serif mb-3" style={{ color: "rgba(240,220,180,0.7)", fontFamily: "'Playfair Display', serif" }}>
                    &ldquo;{form.quote}&rdquo;
                  </p>
                )}
                <div className="w-8 h-px mb-2" style={{ background: "rgba(201,168,76,0.3)" }} />
                <p className="text-sm font-semibold" style={{ color: "rgba(240,220,180,0.85)" }}>{form.name || "Client Name"}</p>
                <p className="text-xs" style={{ color: "rgba(201,168,76,0.5)" }}>{form.occasion}</p>
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase"
                style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c" }}
                data-testid="save-review-btn"
              >
                <Save size={13} />
                {editId ? "Save Changes" : "Add Review"}
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }}
                className="px-4 py-2.5 text-xs tracking-widest uppercase"
                style={{ color: "rgba(240,220,180,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Review list */}
      {testimonials.length === 0 ? (
        <div
          className="text-center py-16 rounded-sm"
          style={{ border: "1px dashed rgba(201,168,76,0.15)", color: "rgba(240,220,180,0.3)" }}
        >
          <Star size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No reviews yet. Add your first client review above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-sm"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.12)" }}
              data-testid={`admin-review-${t.id}`}
            >
              <div className="flex items-start gap-4">
                {/* Star badge */}
                <div
                  className="flex-shrink-0 w-12 h-12 flex flex-col items-center justify-center rounded-sm border"
                  style={{ borderColor: "rgba(201,168,76,0.25)", background: "rgba(201,168,76,0.06)" }}
                >
                  <Star size={16} fill="#c9a84c" style={{ color: "#c9a84c" }} />
                  <span className="text-xs font-bold mt-0.5" style={{ color: "#c9a84c" }}>{t.rating}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold" style={{ color: "rgba(240,220,180,0.9)" }}>{t.name}</p>
                    <span
                      className="text-xs px-2 py-0.5 border flex-shrink-0"
                      style={{ color: "#c9a84c", borderColor: "rgba(201,168,76,0.25)", background: "rgba(201,168,76,0.05)" }}
                    >
                      {t.occasion}
                    </span>
                  </div>
                  <p
                    className="text-sm italic font-serif line-clamp-2"
                    style={{ color: "rgba(240,220,180,0.55)", fontFamily: "'Playfair Display', serif" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => startEdit(t)}
                    className="px-3 py-1.5 text-xs border rounded-sm transition-all hover:opacity-80"
                    style={{ color: "#c9a84c", borderColor: "rgba(201,168,76,0.25)" }}
                    data-testid={`edit-review-${t.id}`}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onRemove(t.id)}
                    className="p-1.5 rounded-sm transition-all hover:opacity-80 flex items-center justify-center"
                    style={{ color: "rgba(220,80,80,0.7)", background: "rgba(220,80,80,0.08)" }}
                    data-testid={`remove-review-${t.id}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Video Panel ─────────────────────────────────────────────────── */

function VideoPanel({
  videos,
  onAdd,
  onRemove,
}: {
  videos: Video[];
  onAdd: (v: Video) => void;
  onRemove: (id: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");

  const { uploadFile, progress } = useUpload({
    authToken: sessionStorage.getItem("ktj_token") ?? undefined,
    onSuccess: (response: { objectPath: string }) => {
      setStatus("done");
      onAdd({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        title: title || "Untitled Video",
        description,
        videoPath: response.objectPath,
        uploadedAt: new Date().toISOString(),
      });
      setTimeout(() => {
        setTitle("");
        setDescription("");
        setStatus("idle");
      }, 1500);
    },
    onError: () => setStatus("error"),
  });

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) { setStatus("error"); return; }
    setStatus("uploading");
    await uploadFile(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.18)",
    color: "rgba(240,220,180,0.9)",
    padding: "10px 14px",
    fontSize: "0.85rem",
    width: "100%",
    outline: "none",
  } as React.CSSProperties;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-xl" style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}>
            Videos
          </h2>
          <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
            {videos.length} video{videos.length !== 1 ? "s" : ""} — uploaded videos appear in the Videos section on your site
          </p>
        </div>
      </div>

      {/* Upload form */}
      <div
        className="p-5 rounded-sm mb-8 space-y-4"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)" }}
      >
        <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>Upload New Video</p>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
              Title *
            </label>
            <input
              style={inputStyle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Live at The Alchemist"
              disabled={status === "uploading"}
            />
          </div>
          <div>
            <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
              Description
            </label>
            <input
              style={inputStyle}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (optional)"
              disabled={status === "uploading"}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {status === "uploading" && (
            <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              <div className="flex items-center gap-2 text-xs" style={{ color: "#c9a84c" }}>
                <Loader2 size={12} className="animate-spin" />
                Uploading… {Math.round(progress)}%
              </div>
              <div className="h-[2px] rounded-full" style={{ background: "rgba(201,168,76,0.12)" }}>
                <div className="h-full rounded-full" style={{ width: `${progress}%`, background: "linear-gradient(90deg,#c9a84c,#f0c040)", transition: "width 0.3s ease" }} />
              </div>
            </motion.div>
          )}
          {status === "done" && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs" style={{ color: "#4ade80" }}>
              <CheckCircle size={14} /> Video uploaded and added to site!
            </motion.div>
          )}
          {status === "error" && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs" style={{ color: "rgba(220,80,80,0.9)" }}>
              <AlertCircle size={14} /> Upload failed — please try again.
            </motion.div>
          )}
        </AnimatePresence>

        {(status === "idle" || status === "error") && (
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
            style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)", color: "#0a0805" }}
            data-testid="pick-video-btn"
          >
            <Upload size={13} />
            {status === "error" ? "Try Again" : "Choose Video File"}
          </button>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={handleFile}
          data-testid="video-file-input"
        />
      </div>

      {/* Video list */}
      {videos.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ border: "1px dashed rgba(201,168,76,0.15)", color: "rgba(240,220,180,0.3)" }}>
          <VideoIcon size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No videos yet. Upload your first video above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {videos.map((v) => (
            <div
              key={v.id}
              className="flex items-center gap-4 p-4 rounded-sm"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.12)" }}
              data-testid={`admin-video-${v.id}`}
            >
              <div
                className="w-20 h-12 flex-shrink-0 rounded-sm overflow-hidden flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(201,168,76,0.1)" }}
              >
                <video src={`/api/storage${v.videoPath}`} className="w-full h-full object-cover" preload="metadata" muted />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-serif font-semibold truncate" style={{ color: "rgba(240,220,180,0.9)" }}>{v.title}</p>
                {v.description && <p className="text-xs truncate" style={{ color: "rgba(240,220,180,0.4)" }}>{v.description}</p>}
                <p className="text-xs mt-0.5" style={{ color: "rgba(201,168,76,0.4)" }}>
                  {new Date(v.uploadedAt).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <button
                onClick={() => onRemove(v.id)}
                className="p-2 rounded-sm transition-all hover:opacity-80 flex-shrink-0"
                style={{ color: "rgba(220,80,80,0.7)", background: "rgba(220,80,80,0.08)" }}
                data-testid={`remove-video-${v.id}`}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Venues Panel ────────────────────────────────────────────────── */

const EVENT_TYPES = [
  "Live Jazz Session",
  "Lounge Performance",
  "Corporate Event",
  "Wedding Reception",
  "Private Party",
  "Concert",
  "Festival",
  "Studio Session",
  "Other",
];

const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function formatDateDisplay(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

function VenuesPanel({
  venues,
  onAdd,
  onRemove,
  onUpdate,
}: {
  venues: Venue[];
  onAdd: (v: Venue) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Venue>) => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const emptyForm = { title: "", venue: "", date: "", time: "", location: "", type: "Live Jazz Session", featured: false, notes: "" };
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);

  const handle = (k: keyof typeof form, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.venue || !form.date || !form.time || !form.location) return;
    if (editId) {
      onUpdate(editId, { ...form, dateDisplay: formatDateDisplay(form.date) });
      setEditId(null);
    } else {
      onAdd({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        ...form,
        notes: form.notes || undefined,
        dateDisplay: formatDateDisplay(form.date),
      });
    }
    setForm(emptyForm);
    setShowForm(false);
  };

  const startEdit = (v: Venue) => {
    setForm({ title: v.title, venue: v.venue, date: v.date, time: v.time, location: v.location, type: v.type, featured: v.featured, notes: v.notes ?? "" });
    setEditId(v.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.18)",
    color: "rgba(240,220,180,0.9)",
    padding: "10px 14px",
    fontSize: "0.85rem",
    width: "100%",
    outline: "none",
  } as React.CSSProperties;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-xl" style={{ color: "rgba(240,220,180,0.9)", fontFamily: "'Playfair Display', serif" }}>
            Performance Venues
          </h2>
          <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.4)" }}>
            {venues.length} upcoming — past dates are removed automatically at midnight
          </p>
        </div>
        <button
          onClick={() => { setShowForm((s) => !s); setEditId(null); setForm(emptyForm); }}
          className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
          style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)", color: "#0a0805" }}
          data-testid="add-venue-btn"
        >
          <Plus size={13} />
          {showForm && !editId ? "Cancel" : "Add Venue"}
        </button>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            key="venue-form"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            onSubmit={submit}
            className="p-5 rounded-sm mb-8 space-y-4"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)" }}
          >
            <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>
              {editId ? "Edit Venue" : "New Venue"}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Event Title *</label>
                <input style={inputStyle} value={form.title} onChange={(e) => handle("title", e.target.value)} placeholder="e.g. Nairobi Jazz Nights" required />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Venue Name *</label>
                <input style={inputStyle} value={form.venue} onChange={(e) => handle("venue", e.target.value)} placeholder="e.g. The Alchemist Bar" required />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Date *</label>
                <input style={inputStyle} type="date" value={form.date} onChange={(e) => handle("date", e.target.value)} required />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Time *</label>
                <input style={inputStyle} value={form.time} onChange={(e) => handle("time", e.target.value)} placeholder="e.g. 8:00 PM — 11:00 PM" required />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Location *</label>
                <input style={inputStyle} value={form.location} onChange={(e) => handle("location", e.target.value)} placeholder="e.g. Westlands, Nairobi" required />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Event Type</label>
                <select
                  value={form.type}
                  onChange={(e) => handle("type", e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer" }}
                >
                  {EVENT_TYPES.map((t) => <option key={t} value={t} style={{ background: "#0a0805" }}>{t}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>Notes (optional)</label>
                <input style={inputStyle} value={form.notes} onChange={(e) => handle("notes", e.target.value)} placeholder="Any extra details..." />
              </div>
            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none">
              <div
                onClick={() => handle("featured", !form.featured)}
                className="w-10 h-5 rounded-full relative transition-all flex-shrink-0"
                style={{ background: form.featured ? "linear-gradient(135deg,#c9a84c,#f0c040)" : "rgba(255,255,255,0.1)" }}
              >
                <div
                  className="absolute top-0.5 w-4 h-4 rounded-full transition-all"
                  style={{ left: form.featured ? "22px" : "2px", background: form.featured ? "#0a0805" : "rgba(240,220,180,0.5)" }}
                />
              </div>
              <span className="text-xs tracking-wider" style={{ color: "rgba(240,220,180,0.6)" }}>
                Mark as Featured Performance
              </span>
              {form.featured && <Star size={12} fill="#c9a84c" color="#c9a84c" />}
            </label>

            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase"
                style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c" }}
                data-testid="save-venue-btn"
              >
                <Save size={13} />
                {editId ? "Save Changes" : "Add Venue"}
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }}
                className="px-4 py-2.5 text-xs tracking-widest uppercase"
                style={{ color: "rgba(240,220,180,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Venue list */}
      {venues.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ border: "1px dashed rgba(201,168,76,0.15)", color: "rgba(240,220,180,0.3)" }}>
          <Calendar size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No upcoming venues. Add your next performance above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {venues.map((v) => (
            <div
              key={v.id}
              className="p-5 rounded-sm"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: v.featured ? "1px solid rgba(201,168,76,0.35)" : "1px solid rgba(201,168,76,0.12)",
              }}
              data-testid={`admin-venue-${v.id}`}
            >
              <div className="flex items-start gap-4">
                {/* Date badge */}
                <div
                  className="flex-shrink-0 w-14 h-14 flex flex-col items-center justify-center rounded-sm border text-center"
                  style={{ borderColor: "rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.06)" }}
                >
                  <span className="text-xl font-serif font-bold leading-none" style={{ color: "#c9a84c" }}>
                    {v.dateDisplay.split(" ")[1]?.replace(",", "") ?? "—"}
                  </span>
                  <span className="text-[10px] tracking-widest uppercase mt-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                    {v.dateDisplay.split(" ")[0]?.slice(0, 3) ?? ""}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {v.featured && <Star size={11} fill="#c9a84c" color="#c9a84c" />}
                    <span className="text-xs px-2 py-0.5 border" style={{ color: "#c9a84c", borderColor: "rgba(201,168,76,0.25)", background: "rgba(201,168,76,0.05)" }}>
                      {v.type}
                    </span>
                  </div>
                  <p className="font-serif font-semibold" style={{ color: "rgba(240,220,180,0.95)", fontFamily: "'Playfair Display', serif" }}>
                    {v.title}
                  </p>
                  <p className="text-sm" style={{ color: "rgba(240,220,180,0.6)" }}>{v.venue}</p>
                  <div className="flex flex-wrap gap-3 mt-1 text-xs" style={{ color: "rgba(240,220,180,0.4)" }}>
                    <span className="flex items-center gap-1"><Clock size={11} style={{ color: "#c9a84c" }} />{v.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} style={{ color: "#c9a84c" }} />{v.location}</span>
                  </div>
                  {v.notes && <p className="text-xs mt-1" style={{ color: "rgba(240,220,180,0.3)" }}>{v.notes}</p>}
                </div>

                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => startEdit(v)}
                    className="px-3 py-1.5 text-xs border rounded-sm transition-all hover:opacity-80"
                    style={{ color: "#c9a84c", borderColor: "rgba(201,168,76,0.25)" }}
                    data-testid={`edit-venue-${v.id}`}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onRemove(v.id)}
                    className="p-1.5 rounded-sm transition-all hover:opacity-80 flex items-center justify-center"
                    style={{ color: "rgba(220,80,80,0.7)", background: "rgba(220,80,80,0.08)" }}
                    data-testid={`remove-venue-${v.id}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

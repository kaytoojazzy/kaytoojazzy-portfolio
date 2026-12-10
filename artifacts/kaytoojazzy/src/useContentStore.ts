import { useState, useEffect, useRef, useCallback } from "react";

export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: string;
  cover: string;
  audioPath?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface Video {
  id: string;
  title: string;
  description?: string;
  videoPath: string;
  uploadedAt: string;
}

export interface Venue {
  id: string;
  title: string;
  venue: string;
  date: string;        // YYYY-MM-DD for comparison
  dateDisplay: string; // e.g. "June 14, 2026"
  time: string;
  location: string;
  type: string;
  featured: boolean;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  occasion: string;
  rating: number;
  quote: string;
}

export interface NowPlaying {
  trackId: string | null;
  isPlaying: boolean;
}

export interface ContentStore {
  tracks: Track[];
  gallery: GalleryImage[];
  videos: Video[];
  venues: Venue[];
  testimonials: Testimonial[];
  nowPlaying: NowPlaying;
}

const DEFAULT_TRACKS: Track[] = [
  {
    id: "1",
    title: "Midnight in Nairobi",
    artist: "KayTooJazzy",
    genre: "Smooth Jazz",
    duration: "4:32",
    cover: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&q=80",
  },
  {
    id: "2",
    title: "Savannah Breeze",
    artist: "KayTooJazzy",
    genre: "Afro Jazz",
    duration: "5:14",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&q=80",
  },
  {
    id: "3",
    title: "Urban Soul",
    artist: "KayTooJazzy",
    genre: "Contemporary",
    duration: "3:58",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80",
  },
  {
    id: "4",
    title: "River of Gold",
    artist: "KayTooJazzy",
    genre: "Fusion",
    duration: "6:05",
    cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&q=80",
  },
];

const DEFAULT_GALLERY: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&q=80&fit=crop",
    alt: "Live performance at jazz festival",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80&fit=crop",
    alt: "Studio recording session",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80&fit=crop",
    alt: "Rooftop jazz evening",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80&fit=crop",
    alt: "Wedding reception performance",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80&fit=crop",
    alt: "Corporate event spotlight",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1524650359799-842906ca1c06?w=600&q=80&fit=crop",
    alt: "Intimate jazz club",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1468164016595-6108e4c60c8b?w=600&q=80&fit=crop",
    alt: "Saxophone player silhouette",
  },
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Amara Wanjiru",
    occasion: "Wedding Reception",
    rating: 5,
    quote: "Precy's saxophone filled the entire ballroom with the most beautiful, soulful sound. Every guest was moved. Our wedding day was absolutely perfect because of KayTooJazzy.",
  },
  {
    id: "t2",
    name: "David Kamau",
    occasion: "Corporate Gala",
    rating: 5,
    quote: "We hired KayTooJazzy for our annual gala and the feedback was phenomenal. Precy's professionalism and artistry made our event truly world-class.",
  },
  {
    id: "t3",
    name: "Sophia Achieng",
    occasion: "Birthday Celebration",
    rating: 5,
    quote: "I wanted something extraordinary for my 30th birthday and KayTooJazzy delivered beyond imagination. The atmosphere was electric and the music was divine.",
  },
  {
    id: "t4",
    name: "Marcus Odhiambo",
    occasion: "Rooftop Dinner",
    rating: 5,
    quote: "We booked Precy for a private dinner and it was the most memorable evening. The saxophone music was hauntingly beautiful — our guests couldn't stop talking about it.",
  },
];

const DEFAULT_NOW_PLAYING: NowPlaying = { trackId: null, isPlaying: false };

const DEFAULTS: ContentStore = {
  tracks: DEFAULT_TRACKS,
  gallery: DEFAULT_GALLERY,
  videos: [],
  venues: [],
  testimonials: DEFAULT_TESTIMONIALS,
  nowPlaying: DEFAULT_NOW_PLAYING,
};

function purgePastVenues(venues: Venue[]): Venue[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return venues.filter((v) => new Date(v.date) >= today);
}

function mergeWithDefaults(data: Partial<ContentStore> & { _initialized?: boolean }): ContentStore {
  return {
    tracks: data._initialized && Array.isArray(data.tracks)
      ? data.tracks
      : Array.isArray(data.tracks) && data.tracks.length > 0
        ? data.tracks
        : DEFAULT_TRACKS,
    gallery: data._initialized && Array.isArray(data.gallery)
      ? data.gallery
      : Array.isArray(data.gallery) && data.gallery.length > 0
        ? data.gallery
        : DEFAULT_GALLERY,
    videos: Array.isArray(data.videos) ? data.videos : [],
    venues: Array.isArray(data.venues) ? purgePastVenues(data.venues) : [],
    testimonials: data._initialized && Array.isArray(data.testimonials)
      ? data.testimonials
      : Array.isArray(data.testimonials) && data.testimonials.length > 0
        ? data.testimonials
        : DEFAULT_TESTIMONIALS,
    nowPlaying: data.nowPlaying ?? DEFAULT_NOW_PLAYING,
  };
}

const API_BASE = "/api";

async function fetchContent(): Promise<ContentStore> {
  try {
    const res = await fetch(`${API_BASE}/content`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json() as { data: (Partial<ContentStore> & { _initialized?: boolean }) | null };
    if (!json.data) return DEFAULTS;
    return mergeWithDefaults(json.data);
  } catch {
    return DEFAULTS;
  }
}

function getAuthHeaders(): Record<string, string> {
  const token = sessionStorage.getItem("ktj_token");
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

async function saveContent(store: ContentStore): Promise<void> {
  const response = await fetch(`${API_BASE}/content`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ ...store, _initialized: true }),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(errorData.error || `Content save failed (HTTP ${response.status})`);
  }
}

const POLL_INTERVAL_MS = 10_000;
const LOCAL_CHANGE_GRACE_MS = 5_000;

export function useContentStore() {
  const [store, setStore] = useState<ContentStore>(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saveError, setSaveError] = useState<string | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const initialized = useRef(false);
  const lastLocalChange = useRef<number>(0);
  const lastFingerprint = useRef<string>("");

  // Load from server on mount
  useEffect(() => {
    fetchContent().then((data) => {
      setStore(data);
      lastFingerprint.current = JSON.stringify(data);
      setLoading(false);
      initialized.current = true;
    });
  }, []);

  // Poll for changes from other devices every 10 seconds
  useEffect(() => {
    pollTimer.current = setInterval(async () => {
      // Skip if a local change was made very recently (grace window)
      if (Date.now() - lastLocalChange.current < LOCAL_CHANGE_GRACE_MS) return;
      const fresh = await fetchContent();
      const fingerprint = JSON.stringify(fresh);
      if (fingerprint !== lastFingerprint.current) {
        lastFingerprint.current = fingerprint;
        setStore(fresh);
      }
    }, POLL_INTERVAL_MS);
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
    };
  }, []);

  // Debounced save to server whenever store changes (skip first render)
  useEffect(() => {
    if (!initialized.current) return;
    lastLocalChange.current = Date.now();
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveContent(store).then(() => {
        lastFingerprint.current = JSON.stringify(store);
        setSaveError(null);
      }).catch((error: unknown) => {
        setSaveError(error instanceof Error ? error.message : "Content could not be saved");
      });
    }, 600);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [store]);

  const setTracks = useCallback((tracks: Track[]) => setStore((s) => ({ ...s, tracks })), []);
  const setGallery = useCallback((gallery: GalleryImage[]) => setStore((s) => ({ ...s, gallery })), []);

  const addTrack = useCallback((track: Track) =>
    setStore((s) => ({ ...s, tracks: [...s.tracks, track] })), []);
  const removeTrack = useCallback((id: string) =>
    setStore((s) => ({ ...s, tracks: s.tracks.filter((t) => t.id !== id) })), []);
  const updateTrackAudio = useCallback((id: string, audioPath: string) =>
    setStore((s) => ({
      ...s,
      tracks: s.tracks.map((t) => (t.id === id ? { ...t, audioPath } : t)),
    })), []);

  const addGalleryImage = useCallback((img: GalleryImage) =>
    setStore((s) => ({ ...s, gallery: [...s.gallery, img] })), []);
  const removeGalleryImage = useCallback((id: string) =>
    setStore((s) => ({ ...s, gallery: s.gallery.filter((g) => g.id !== id) })), []);

  const addVideo = useCallback((video: Video) =>
    setStore((s) => ({ ...s, videos: [video, ...s.videos] })), []);
  const removeVideo = useCallback((id: string) =>
    setStore((s) => ({ ...s, videos: s.videos.filter((v) => v.id !== id) })), []);

  const addVenue = useCallback((venue: Venue) =>
    setStore((s) => ({
      ...s,
      venues: [...s.venues, venue].sort((a, b) => a.date.localeCompare(b.date)),
    })), []);
  const removeVenue = useCallback((id: string) =>
    setStore((s) => ({ ...s, venues: s.venues.filter((v) => v.id !== id) })), []);
  const updateVenue = useCallback((id: string, updates: Partial<Venue>) =>
    setStore((s) => ({
      ...s,
      venues: s.venues.map((v) => (v.id === id ? { ...v, ...updates } : v)),
    })), []);

  const addTestimonial = useCallback((t: Testimonial) =>
    setStore((s) => ({ ...s, testimonials: [...s.testimonials, t] })), []);
  const removeTestimonial = useCallback((id: string) =>
    setStore((s) => ({ ...s, testimonials: s.testimonials.filter((t) => t.id !== id) })), []);
  const updateTestimonial = useCallback((id: string, updates: Partial<Testimonial>) =>
    setStore((s) => ({
      ...s,
      testimonials: s.testimonials.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })), []);
  const setTestimonials = useCallback((testimonials: Testimonial[]) =>
    setStore((s) => ({ ...s, testimonials })), []);

  const setNowPlaying = useCallback((np: NowPlaying) =>
    setStore((s) => ({ ...s, nowPlaying: np })), []);

  return {
    loading,
    saveError,
    tracks: store.tracks,
    gallery: store.gallery,
    videos: store.videos,
    venues: store.venues,
    testimonials: store.testimonials,
    nowPlaying: store.nowPlaying,
    setTracks,
    setGallery,
    addTrack,
    removeTrack,
    updateTrackAudio,
    addGalleryImage,
    removeGalleryImage,
    addVideo,
    removeVideo,
    addVenue,
    removeVenue,
    updateVenue,
    addTestimonial,
    removeTestimonial,
    updateTestimonial,
    setTestimonials,
    setNowPlaying,
  };
}

export { DEFAULT_TRACKS, DEFAULT_GALLERY, DEFAULT_TESTIMONIALS };

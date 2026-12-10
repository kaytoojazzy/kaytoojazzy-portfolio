import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, VolumeX, Rewind, FastForward, Radio,
} from "lucide-react";
import { useContentStore } from "@/hooks/useContentStore";

const AUDIO_BASE = "/api/storage";
const SEEK_SECONDS = 10;

function WaveformBars({ playing }: { playing: boolean }) {
  const bars = Array.from({ length: 28 }, (_, i) => ({
    maxH: 8 + ((i * 7 + 13) % 20),
    speed: 0.8 + (i % 5) * 0.15,
    delay: i * 0.04,
  }));
  return (
    <div className="flex items-end gap-[3px] h-8">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            height: playing ? `${bar.maxH}px` : "4px",
            background: "linear-gradient(to top, #c9a84c, #f0c040)",
            transition: playing ? "none" : "height 0.4s ease",
            animation: playing
              ? `wave ${bar.speed}s ease-in-out ${bar.delay}s infinite alternate`
              : "none",
            ["--max-h" as string]: `${bar.maxH}px`,
            ["--duration" as string]: `${bar.speed}s`,
          }}
        />
      ))}
    </div>
  );
}

function NowPlayingPulse() {
  return (
    <span className="relative flex items-center gap-1.5">
      <span className="relative flex h-2 w-2">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ background: "#4ade80" }}
        />
        <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#4ade80" }} />
      </span>
      <span className="text-xs tracking-widest uppercase" style={{ color: "#4ade80", fontSize: "10px" }}>
        Now Playing
      </span>
    </span>
  );
}

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80&fit=crop";

export default function MusicPlayer() {
  const { tracks, nowPlaying, setNowPlaying } = useContentStore();
  const [currentTrack, setCurrentTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [seekFeedback, setSeekFeedback] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const seekFeedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const safeIndex = tracks.length > 0 ? Math.min(currentTrack, tracks.length - 1) : 0;
  const track = tracks[safeIndex];
  const hasAudio = !!track?.audioPath;
  const audioSrc = hasAudio ? `${AUDIO_BASE}${track.audioPath}` : null;

  // Mount/unmount audio element
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      // Auto-advance to next track
      setCurrentTrack((c) => {
        const next = (c + 1) % (tracks.length || 1);
        return next;
      });
      setProgress(0);
      setPlaying(true);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update src when track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setProgress(0);
    setDuration(0);
    if (audioSrc) {
      audio.src = audioSrc;
      audio.load();
    } else {
      audio.src = "";
    }
  }, [audioSrc, safeIndex]);

  // Sync play/pause to audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing && audioSrc) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, audioSrc]);

  // Sync mute
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  // Publish "Now Playing" to store — skip initial mount so we don't clobber
  // another device's active session on page load.
  const hasMountedNP = useRef(false);
  useEffect(() => {
    if (!hasMountedNP.current) {
      hasMountedNP.current = true;
      return;
    }
    if (!track) return;
    setNowPlaying({ trackId: playing ? track.id : null, isPlaying: playing });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, track?.id]);

  const showFeedback = (msg: string) => {
    setSeekFeedback(msg);
    if (seekFeedbackTimer.current) clearTimeout(seekFeedbackTimer.current);
    seekFeedbackTimer.current = setTimeout(() => setSeekFeedback(null), 900);
  };

  const togglePlay = () => {
    setPlaying((p) => !p);
  };

  const selectTrack = useCallback((index: number) => {
    setCurrentTrack(index);
    setPlaying(true);
    setProgress(0);
  }, []);

  const prevTrack = () => {
    // If more than 3 seconds in, restart current track first
    if (progress > 3 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setProgress(0);
    } else {
      setCurrentTrack((c) => (c - 1 + tracks.length) % tracks.length);
      setProgress(0);
    }
    setPlaying(true);
  };

  const nextTrack = () => {
    setCurrentTrack((c) => (c + 1) % tracks.length);
    setProgress(0);
    setPlaying(true);
  };

  const rewind = () => {
    const audio = audioRef.current;
    if (audio && duration) {
      const t = Math.max(0, audio.currentTime - SEEK_SECONDS);
      audio.currentTime = t;
      setProgress(t);
      showFeedback(`−${SEEK_SECONDS}s`);
    }
  };

  const fastForward = () => {
    const audio = audioRef.current;
    if (audio && duration) {
      const t = Math.min(duration, audio.currentTime + SEEK_SECONDS);
      audio.currentTime = t;
      setProgress(t);
      showFeedback(`+${SEEK_SECONDS}s`);
    }
  };

  const seekTo = (pct: number) => {
    const audio = audioRef.current;
    if (audio && duration) {
      const t = (pct / 100) * duration;
      audio.currentTime = t;
      setProgress(t);
    } else {
      setProgress((pct / 100) * 272);
    }
  };

  const progressPct = duration > 0 ? (progress / duration) * 100 : hasAudio ? 0 : 30;

  const formatTime = (s: number) => {
    if (!isFinite(s) || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  // Determine if another device (not this one) is playing a different track
  const remoteNowPlayingId = nowPlaying?.isPlaying ? nowPlaying.trackId : null;
  const remoteTrackIndex = remoteNowPlayingId
    ? tracks.findIndex((t) => t.id === remoteNowPlayingId)
    : -1;
  const isRemotePlaying = remoteTrackIndex !== -1 && remoteTrackIndex !== safeIndex && !playing;

  return (
    <section id="music" className="py-28 relative" ref={ref} data-testid="music-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.05) 0%, transparent 60%)",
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
            Listen
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold"
            style={{
              color: "rgba(240,220,180,0.95)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Featured Tracks
          </h2>
          <div className="section-divider mx-auto mt-6" style={{ maxWidth: "200px" }} />
        </motion.div>

        {/* Remote "Now Playing" banner */}
        <AnimatePresence>
          {isRemotePlaying && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 px-5 py-3 rounded-sm mb-6"
              style={{
                background: "rgba(74,222,128,0.07)",
                border: "1px solid rgba(74,222,128,0.2)",
              }}
            >
              <Radio size={15} style={{ color: "#4ade80" }} className="flex-shrink-0" />
              <p className="text-xs" style={{ color: "rgba(240,220,180,0.7)" }}>
                <span style={{ color: "#4ade80" }}>Now Playing</span> on another device:{" "}
                <span className="font-semibold" style={{ color: "rgba(240,220,180,0.9)" }}>
                  {tracks[remoteTrackIndex]?.title}
                </span>
              </p>
              <button
                onClick={() => selectTrack(remoteTrackIndex)}
                className="ml-auto text-xs px-3 py-1 rounded-sm flex-shrink-0 transition-all hover:opacity-80"
                style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80" }}
              >
                Switch
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {tracks.length === 0 ? (
          <div
            className="text-center py-20 rounded-sm"
            style={{
              border: "1px dashed rgba(201,168,76,0.15)",
              color: "rgba(240,220,180,0.35)",
            }}
          >
            <p className="text-sm">No tracks yet — add some from the admin panel.</p>
          </div>
        ) : (
          <>
            {/* Main Player */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="glass-card rounded-sm p-8 md:p-10 mb-8 relative overflow-hidden"
              style={{
                boxShadow:
                  "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.1)",
              }}
            >
              {/* Seek feedback flash */}
              <AnimatePresence>
                {seekFeedback && (
                  <motion.div
                    key={seekFeedback + Date.now()}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-sm text-xs font-bold pointer-events-none"
                    style={{
                      background: "rgba(201,168,76,0.2)",
                      border: "1px solid rgba(201,168,76,0.3)",
                      color: "#f0c040",
                    }}
                  >
                    {seekFeedback}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Album art */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    animate={playing ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4"
                    style={{ borderColor: "rgba(201,168,76,0.3)" }}
                  >
                    <img
                      src={track.cover || DEFAULT_COVER}
                      alt={track.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_COVER;
                      }}
                    />
                  </motion.div>
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at center, rgba(201,168,76,0.1) 0%, transparent 60%)",
                    }}
                  />
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-10"
                    style={{
                      background: "#0a0805",
                      border: "2px solid rgba(201,168,76,0.5)",
                    }}
                  />
                </div>

                {/* Track info + controls */}
                <div className="flex-1 w-full text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>
                      {track.genre}
                    </p>
                    {playing && <NowPlayingPulse />}
                    {hasAudio && !playing && (
                      <span
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", fontSize: "10px" }}
                      >
                        LIVE
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-serif font-bold mb-1"
                    style={{
                      color: "rgba(240,220,180,0.95)",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {track.title}
                  </h3>
                  <p className="text-sm mb-6" style={{ color: "rgba(240,220,180,0.5)" }}>
                    {track.artist}
                  </p>

                  <div className="flex justify-center md:justify-start mb-6">
                    <WaveformBars playing={playing} />
                  </div>

                  {/* Progress bar */}
                  <div className="mb-5">
                    <div
                      className="w-full h-[3px] rounded-full cursor-pointer relative group"
                      style={{ background: "rgba(201,168,76,0.15)" }}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const pct = ((e.clientX - rect.left) / rect.width) * 100;
                        seekTo(Math.max(0, Math.min(100, pct)));
                      }}
                      data-testid="music-progress-bar"
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${progressPct}%`,
                          background: "linear-gradient(90deg, #c9a84c, #f0c040)",
                        }}
                      />
                      <div
                        className="absolute top-1/2 w-4 h-4 rounded-full border-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          left: `${progressPct}%`,
                          transform: "translateX(-50%) translateY(-50%)",
                          background: "#f0c040",
                          borderColor: "#0a0805",
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-xs" style={{ color: "rgba(201,168,76,0.5)" }}>
                        {hasAudio ? formatTime(progress) : formatTime((progressPct / 100) * 272)}
                      </span>
                      <span className="text-xs" style={{ color: "rgba(201,168,76,0.5)" }}>
                        {hasAudio && duration ? formatTime(duration) : track.duration}
                      </span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center md:justify-start gap-4 md:gap-5">
                    {/* Prev */}
                    <button
                      onClick={prevTrack}
                      className="transition-all hover:opacity-80 active:scale-90"
                      style={{ color: "rgba(240,220,180,0.6)" }}
                      title="Previous track (or restart if >3s in)"
                      data-testid="music-prev-btn"
                    >
                      <SkipBack size={20} />
                    </button>

                    {/* Rewind 10s */}
                    <button
                      onClick={rewind}
                      disabled={!hasAudio}
                      className="transition-all hover:opacity-80 active:scale-90 disabled:opacity-20"
                      style={{ color: "rgba(240,220,180,0.6)" }}
                      title="Rewind 10 seconds"
                      data-testid="music-rewind-btn"
                    >
                      <Rewind size={18} />
                    </button>

                    {/* Play / Pause */}
                    <button
                      onClick={togglePlay}
                      className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #f0c040)",
                        color: "#0a0805",
                      }}
                      data-testid="music-play-btn"
                    >
                      {playing ? (
                        <Pause size={22} />
                      ) : (
                        <Play size={22} fill="currentColor" />
                      )}
                    </button>

                    {/* Fast-forward 10s */}
                    <button
                      onClick={fastForward}
                      disabled={!hasAudio}
                      className="transition-all hover:opacity-80 active:scale-90 disabled:opacity-20"
                      style={{ color: "rgba(240,220,180,0.6)" }}
                      title="Fast-forward 10 seconds"
                      data-testid="music-forward-btn"
                    >
                      <FastForward size={18} />
                    </button>

                    {/* Next */}
                    <button
                      onClick={nextTrack}
                      className="transition-all hover:opacity-80 active:scale-90"
                      style={{ color: "rgba(240,220,180,0.6)" }}
                      title="Next track"
                      data-testid="music-next-btn"
                    >
                      <SkipForward size={20} />
                    </button>

                    {/* Volume */}
                    <button
                      onClick={() => setMuted((m) => !m)}
                      className="ml-2 hidden md:flex items-center gap-2 transition-all hover:opacity-80"
                      style={{ color: muted ? "rgba(201,168,76,0.4)" : "rgba(240,220,180,0.5)" }}
                      data-testid="music-mute-btn"
                    >
                      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>

                  {/* Seek hint */}
                  {hasAudio && (
                    <p className="text-xs mt-4 text-center md:text-left" style={{ color: "rgba(240,220,180,0.2)" }}>
                      ⏮ ⏭ skip track &nbsp;·&nbsp; ⏪ ⏩ jump ±{SEEK_SECONDS}s &nbsp;·&nbsp; click bar to seek
                    </p>
                  )}

                  {!hasAudio && (
                    <p className="text-xs mt-4 text-center md:text-left" style={{ color: "rgba(240,220,180,0.25)" }}>
                      Upload an MP3 in the admin panel to enable real playback
                    </p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Track list */}
            <div className="space-y-3">
              {tracks.map((t, i) => {
                const isActive = safeIndex === i;
                const isNowPlaying = nowPlaying?.trackId === t.id && nowPlaying.isPlaying;
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    onClick={() => selectTrack(i)}
                    className="glass-card flex items-center gap-4 p-4 rounded-sm cursor-pointer transition-all"
                    style={{
                      borderColor: isActive
                        ? "rgba(201,168,76,0.4)"
                        : "rgba(201,168,76,0.1)",
                      background: isActive
                        ? "rgba(201,168,76,0.06)"
                        : "rgba(255,255,255,0.03)",
                    }}
                    data-testid={`track-item-${t.id}`}
                  >
                    <div className="w-12 h-12 rounded-sm overflow-hidden flex-shrink-0">
                      <img
                        src={t.cover || DEFAULT_COVER}
                        alt={t.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_COVER;
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p
                          className="font-serif font-semibold truncate"
                          style={{
                            color: isActive ? "#c9a84c" : "rgba(240,220,180,0.9)",
                          }}
                        >
                          {t.title}
                        </p>
                        {isNowPlaying && (
                          <NowPlayingPulse />
                        )}
                        {!isNowPlaying && t.audioPath && (
                          <span
                            className="text-xs px-1 rounded flex-shrink-0"
                            style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", fontSize: "9px" }}
                          >
                            MP3
                          </span>
                        )}
                      </div>
                      <p className="text-xs" style={{ color: "rgba(240,220,180,0.4)" }}>
                        {t.artist} · {t.genre}
                      </p>
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: "rgba(201,168,76,0.5)" }}>
                      {t.duration}
                    </span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "rgba(201,168,76,0.1)",
                        color: "#c9a84c",
                      }}
                    >
                      {isActive && playing ? (
                        <Pause size={14} />
                      ) : (
                        <Play size={14} fill="currentColor" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

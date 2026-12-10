import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, CheckCircle, AlertCircle, Loader2, Music } from "lucide-react";
import { useUpload } from "@workspace/object-storage-web";

interface AudioUploadProps {
  trackId: string;
  trackTitle: string;
  currentAudioPath?: string;
  onUploaded: (trackId: string, objectPath: string) => void;
}

export default function AudioUpload({
  trackId,
  trackTitle,
  currentAudioPath,
  onUploaded,
}: AudioUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [fileName, setFileName] = useState<string | null>(null);

  const authToken = sessionStorage.getItem("ktj_token") ?? undefined;
  const { uploadFile, progress } = useUpload({
    authToken,
    onSuccess: (response: { objectPath: string }) => {
      setStatus("done");
      onUploaded(trackId, response.objectPath);
    },
    onError: () => {
      setStatus("error");
    },
  });

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("audio/")) {
      setStatus("error");
      return;
    }
    setFileName(file.name);
    setStatus("uploading");
    await uploadFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  const hasAudio = !!currentAudioPath;

  return (
    <div
      className="mt-2 rounded-sm p-3"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Music
            size={13}
            style={{ color: hasAudio ? "#c9a84c" : "rgba(240,220,180,0.3)", flexShrink: 0 }}
          />
          <span
            className="text-xs truncate"
            style={{ color: hasAudio ? "rgba(201,168,76,0.7)" : "rgba(240,220,180,0.35)" }}
          >
            {hasAudio ? "Audio file uploaded" : "No audio file"}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <AnimatePresence mode="wait">
            {status === "uploading" && (
              <motion.div
                key="uploading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-xs"
                style={{ color: "#c9a84c" }}
              >
                <Loader2 size={12} className="animate-spin" />
                {Math.round(progress)}%
              </motion.div>
            )}
            {status === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-xs"
                style={{ color: "#4ade80" }}
              >
                <CheckCircle size={12} />
                Uploaded
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-xs"
                style={{ color: "rgba(220,80,80,0.9)" }}
              >
                <AlertCircle size={12} />
                Failed
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => inputRef.current?.click()}
            disabled={status === "uploading"}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-all hover:opacity-80 disabled:opacity-40"
            style={{
              color: "#c9a84c",
              borderColor: "rgba(201,168,76,0.25)",
              background: "rgba(201,168,76,0.05)",
            }}
            data-testid={`upload-audio-${trackId}`}
          >
            <Upload size={11} />
            {hasAudio ? "Replace" : "Upload MP3"}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <AnimatePresence>
        {status === "uploading" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 overflow-hidden"
          >
            <div className="h-[2px] rounded-full" style={{ background: "rgba(201,168,76,0.12)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #c9a84c, #f0c040)",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
            {fileName && (
              <p className="text-xs mt-1 truncate" style={{ color: "rgba(240,220,180,0.35)" }}>
                {fileName}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={handleFile}
        data-testid={`audio-file-input-${trackId}`}
      />
    </div>
  );
}

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, CheckCircle, AlertCircle, Loader2, ImagePlus, Link } from "lucide-react";
import { useUpload } from "@workspace/object-storage-web";
import type { GalleryImage } from "@/hooks/useContentStore";

interface GalleryImageUploadProps {
  onAdd: (img: GalleryImage) => void;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function GalleryImageUpload({ onAdd }: GalleryImageUploadProps) {
  const [mode, setMode] = useState<"idle" | "upload" | "url">("idle");
  const [altText, setAltText] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const authToken = sessionStorage.getItem("ktj_token") ?? undefined;
  const { uploadFile, progress } = useUpload({
    authToken,
    onSuccess: (response: { objectPath: string }) => {
      setStatus("done");
      const src = `/api/storage${response.objectPath}`;
      onAdd({ id: generateId(), src, alt: altText || "Performance photo" });
      setTimeout(() => {
        setMode("idle");
        setAltText("");
        setPreviewSrc(null);
        setStatus("idle");
      }, 1200);
    },
    onError: () => setStatus("error"),
  });

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setStatus("error"); return; }
    setPreviewSrc(URL.createObjectURL(file));
    setStatus("uploading");
    await uploadFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;
    onAdd({ id: generateId(), src: urlInput, alt: altText || "Performance photo" });
    setUrlInput("");
    setAltText("");
    setMode("idle");
  };

  const btnBase = {
    border: "1px solid rgba(201,168,76,0.25)",
    background: "rgba(201,168,76,0.06)",
    color: "#c9a84c",
  };

  if (mode === "idle") {
    return (
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMode("upload")}
          className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
          style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)", color: "#0a0805" }}
          data-testid="upload-gallery-btn"
        >
          <Upload size={13} />
          Upload Photo
        </button>
        <button
          onClick={() => setMode("url")}
          className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
          style={btnBase}
          data-testid="add-gallery-url-btn"
        >
          <Link size={13} />
          Add URL
        </button>
      </div>
    );
  }

  if (mode === "upload") {
    return (
      <div
        className="rounded-sm p-5 space-y-4"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)" }}
      >
        <div className="flex items-center justify-between">
          <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>
            Upload Photo
          </p>
          <button
            onClick={() => { setMode("idle"); setStatus("idle"); setPreviewSrc(null); }}
            className="text-xs"
            style={{ color: "rgba(240,220,180,0.4)" }}
          >
            Cancel
          </button>
        </div>

        <div>
          <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
            Caption (optional)
          </label>
          <input
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="e.g. Wedding reception performance"
            disabled={status === "uploading"}
            className="w-full text-sm outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(201,168,76,0.18)",
              color: "rgba(240,220,180,0.9)",
              padding: "10px 14px",
            }}
          />
        </div>

        {previewSrc && status !== "done" && (
          <div className="w-32 h-32 rounded-sm overflow-hidden border" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
            <img src={previewSrc} alt="preview" className="w-full h-full object-cover" />
          </div>
        )}

        <AnimatePresence mode="wait">
          {status === "uploading" && (
            <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              <div className="flex items-center gap-2 text-xs" style={{ color: "#c9a84c" }}>
                <Loader2 size={12} className="animate-spin" />
                Uploading… {Math.round(progress)}%
              </div>
              <div className="h-[2px] rounded-full" style={{ background: "rgba(201,168,76,0.12)" }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${progress}%`, background: "linear-gradient(90deg, #c9a84c, #f0c040)", transition: "width 0.3s ease" }}
                />
              </div>
            </motion.div>
          )}
          {status === "done" && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs" style={{ color: "#4ade80" }}>
              <CheckCircle size={14} />
              Photo added to gallery!
            </motion.div>
          )}
          {status === "error" && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs" style={{ color: "rgba(220,80,80,0.9)" }}>
              <AlertCircle size={14} />
              Upload failed — please try again.
            </motion.div>
          )}
        </AnimatePresence>

        {status === "idle" || status === "error" ? (
          <button
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
            style={{ background: "linear-gradient(135deg, #c9a84c, #f0c040)", color: "#0a0805" }}
            data-testid="pick-image-btn"
          >
            <ImagePlus size={13} />
            {status === "error" ? "Try Again" : "Choose Image"}
          </button>
        ) : null}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
          data-testid="gallery-file-input"
        />
      </div>
    );
  }

  // URL mode
  return (
    <form
      onSubmit={handleUrl}
      className="rounded-sm p-5 space-y-4"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)" }}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs tracking-widest uppercase" style={{ color: "#c9a84c" }}>
          Add from URL
        </p>
        <button
          type="button"
          onClick={() => { setMode("idle"); setUrlInput(""); setAltText(""); }}
          className="text-xs"
          style={{ color: "rgba(240,220,180,0.4)" }}
        >
          Cancel
        </button>
      </div>

      <div>
        <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
          Image URL *
        </label>
        <input
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="https://..."
          required
          className="w-full text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(201,168,76,0.18)",
            color: "rgba(240,220,180,0.9)",
            padding: "10px 14px",
          }}
          data-testid="new-gallery-url"
        />
      </div>

      <div>
        <label className="text-xs tracking-wider uppercase block mb-1.5" style={{ color: "rgba(201,168,76,0.5)" }}>
          Caption (optional)
        </label>
        <input
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          placeholder="e.g. Wedding reception performance"
          className="w-full text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(201,168,76,0.18)",
            color: "rgba(240,220,180,0.9)",
            padding: "10px 14px",
          }}
          data-testid="new-gallery-alt"
        />
      </div>

      {urlInput && (
        <div className="w-24 h-24 rounded-sm overflow-hidden border" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
          <img src={urlInput} alt="preview" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase"
          style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c" }}
          data-testid="save-gallery-btn"
        >
          Add Photo
        </button>
      </div>
    </form>
  );
}

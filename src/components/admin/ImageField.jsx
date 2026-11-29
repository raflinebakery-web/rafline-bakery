import { useRef, useState } from "react";
import { AlertCircle, Camera, Trash2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCEPT = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
const MAX_BYTES = 4 * 1024 * 1024;

export default function ImageField({ label, value, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (files) => {
    const file = files?.[0];
    if (!file) return;
    setError("");
    if (!ACCEPT.includes(file.type)) {
      setError("Format tidak didukung. Gunakan JPG, PNG, WEBP, AVIF, atau GIF.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Ukuran gambar maksimal 4 MB.");
      return;
    }

    setBusy(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unggahan gagal.");
      onChange(data.url);
    } catch (uploadError) {
      setError(uploadError.message || "Unggahan gagal. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
      className={cn(
        "flex flex-col border bg-[#FDFBF7] p-3 transition-colors",
        dragging ? "border-[#C5A059] bg-[#F6EEE0]" : "border-[#EAD8C0]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">{label}</p>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            disabled={busy}
            aria-label={`Hapus gambar ${label}`}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#EAD8C0] text-[#6B4A3F] transition-colors hover:border-[#B3452F] hover:text-[#B3452F] disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-2 aspect-[4/3] overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2]">
        {value ? (
          <img src={value} alt={label} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[#D9C3A0] px-3 text-center">
            <Camera className="h-5 w-5 text-[#C5A059]" aria-hidden="true" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">Belum ada foto</span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 border border-dashed border-[#C5A059] bg-white px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3E2723] transition-colors hover:bg-[#F6EEE0] disabled:opacity-50"
      >
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        {busy ? "Mengunggah…" : value ? "Ganti foto" : "Seret atau pilih foto"}
      </button>

      {error && (
        <p role="alert" className="mt-2 flex items-start gap-1.5 border border-[#B3452F] bg-[#FBEAE4] p-2 text-[11px] leading-snug text-[#8E3524]">
          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT.join(",")}
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}

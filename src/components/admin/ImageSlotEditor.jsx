import { useRef, useState } from "react";
import { AlertCircle, Camera, Trash2, Upload } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

const ACCEPT = ["jpg", "jpeg", "png", "webp"];
const MAX_BYTES = 5 * 1024 * 1024;

// Uploads to the public site-media bucket under a stable per-slot path so
// re-uploading a slot simply overwrites the object.
export async function uploadSlotImage(slot, file) {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${slot}.${ext}`;
  const { error } = await supabase.storage
    .from("site-media")
    .upload(path, file, { upsert: true, contentType: file.type });
  if (error) throw error;

  const { data } = supabase.storage.from("site-media").getPublicUrl(path);
  return data?.publicUrl || "";
}

export default function ImageSlotEditor({ slot, group, label, imageUrl, onSaved }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (files) => {
    const file = files?.[0];
    if (!file) return;

    setError("");
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!ACCEPT.includes(ext)) {
      setError(`Format .${ext} tidak didukung. Gunakan JPG, PNG, atau WEBP.`);
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`${file.name} melebihi batas 5 MB.`);
      return;
    }

    setBusy(true);
    try {
      const publicUrl = await uploadSlotImage(slot, file);
      const { error: dbError } = await supabase
        .from("site_images")
        .upsert({ slot, image_url: publicUrl }, { onConflict: "slot" });
      if (dbError) throw dbError;
      await onSaved?.();
    } catch {
      setError("Unggahan gagal. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    if (!imageUrl) return;
    setBusy(true);
    setError("");
    try {
      const { error: dbError } = await supabase.from("site_images").delete().eq("slot", slot);
      if (dbError) throw dbError;
      await onSaved?.();
    } catch {
      setError("Foto gagal dihapus. Silakan coba lagi.");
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
        "flex flex-col border bg-[#FDFBF7] p-4 transition-colors",
        dragging ? "border-[#C5A059] bg-[#F6EEE0]" : "border-[#EAD8C0]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-[#9A6B2F]">{group}</p>
          <h3 className="font-display mt-1 text-[19px] leading-tight text-[#3E2723]">{label}</h3>
        </div>
        {imageUrl && (
          <button
            type="button"
            onClick={handleRemove}
            disabled={busy}
            aria-label={`Hapus foto ${label}`}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#EAD8C0] text-[#6B4A3F] transition-colors hover:border-[#B3452F] hover:text-[#B3452F] disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="relative mt-3 aspect-[4/3] overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2]">
        {imageUrl ? (
          <Image src={imageUrl} alt={label} className="h-full w-full" fittingType="fill" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[#D9C3A0] px-3 text-center">
            <Camera className="h-5 w-5 text-[#C5A059]" aria-hidden="true" />
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.22em] text-[#9A6B2F]">Belum ada foto</span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-dashed border-[#C5A059] bg-white px-3 py-3 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#3E2723] transition-colors hover:bg-[#F6EEE0] disabled:opacity-50"
      >
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        {busy ? "Mengunggah…" : imageUrl ? "Ganti foto" : "Seret atau pilih foto"}
      </button>
      <p className="mt-2 text-center text-[10px] text-[#3E2723]/50">JPG, PNG, atau WEBP · maks 5 MB</p>

      {error && (
        <p role="alert" className="mt-2 flex items-start gap-1.5 border border-[#B3452F] bg-[#FBEAE4] p-2 text-[10.5px] leading-snug text-[#8E3524]">
          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAdminAuth } from "@/lib/AdminAuthContext";
import { TEXT_FIELDS, IMAGE_SLOTS, loadSiteText, loadSiteImages, loadPromos } from "@/lib/content";
import ImageSlotEditor from "@/components/admin/ImageSlotEditor";
import PromoAdmin from "@/components/admin/PromoAdmin";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "teks", label: "Teks" },
  { id: "gambar", label: "Gambar" },
  { id: "promo", label: "Promo & News" },
];

const fieldClass =
  "mt-2 w-full border border-[#EAD8C0] bg-white px-4 py-3 text-[13px] text-[#3E2723] outline-none transition focus:border-[#C5A059]";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]";

function TextEditor({ field, value, onSaved }) {
  const [draft, setDraft] = useState(value);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setDraft(value), [value]);

  const save = async () => {
    setBusy(true);
    setError("");
    try {
      const { error: upsertError } = await supabase
        .from("site_content")
        .upsert({ key: field.key, value: draft }, { onConflict: "key" });
      if (upsertError) throw upsertError;
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      await onSaved?.();
    } catch {
      setError("Gagal menyimpan. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  const dirty = draft !== value;

  return (
    <div className="border border-[#EAD8C0] bg-[#FDFBF7] p-5">
      <label className="block">
        <span className={labelClass}>{field.label}</span>
        {field.multiline ? (
          <textarea rows={4} value={draft} onChange={(event) => setDraft(event.target.value)} className={fieldClass} />
        ) : (
          <input type="text" value={draft} onChange={(event) => setDraft(event.target.value)} className={fieldClass} />
        )}
      </label>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={busy || !dirty}
          className="inline-flex items-center gap-2 border border-[#3E2723] bg-[#C5A059] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {saved ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          {saved ? "Tersimpan" : busy ? "Menyimpan…" : "Simpan"}
        </button>
        {error && <span className="text-[10.5px] text-[#B3452F]">{error}</span>}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { isAdmin, loading, signOut } = useAdminAuth();
  const [tab, setTab] = useState("teks");
  const [text, setText] = useState(null);
  const [images, setImages] = useState(null);
  const [promoCount, setPromoCount] = useState(null);

  const reload = useCallback(async () => {
    const [nextText, nextImages, promos] = await Promise.all([
      loadSiteText().catch(() => null),
      loadSiteImages().catch(() => null),
      loadPromos(false).catch(() => []),
    ]);
    setText(nextText);
    setImages(nextImages);
    setPromoCount(promos.length);
  }, []);

  useEffect(() => {
    if (isAdmin) reload();
  }, [isAdmin, reload]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#EAD8C0] border-t-[#9A6B2F]" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-6">
        <div className="max-w-[420px] text-center">
          <h1 className="font-display text-[28px] text-[#3E2723]">Khusus admin</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-[#3E2723]/70">
            Hanya admin RAFLINE BAKERY yang dapat membuka panel pengeditan.
          </p>
          <Link to="/admin" className="mt-6 inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F] underline underline-offset-4">
            Ke halaman login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
        <div className="flex items-start justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B4A3F] transition-colors hover:text-[#9A6B2F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Lihat website
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 border border-[#EAD8C0] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B4A3F] transition-colors hover:border-[#B3452F] hover:text-[#B3452F]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Keluar
          </button>
        </div>

        <p className="mt-8 text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Panel Admin</p>
        <h1 className="font-display mt-3 text-[clamp(1.9rem,1.4rem_+_2vw,2.9rem)] leading-[1.1] text-[#3E2723]">
          Edit isi website
        </h1>
        {promoCount !== null && (
          <p className="mt-3 text-[12px] text-[#3E2723]/60">{promoCount} promo &amp; news tersimpan.</p>
        )}

        <div className="mt-8 flex gap-2 border-b border-[#EAD8C0]">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "-mb-px border-b-2 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                tab === item.id
                  ? "border-[#9A6B2F] text-[#3E2723]"
                  : "border-transparent text-[#3E2723]/50 hover:text-[#3E2723]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "teks" && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {(text ? TEXT_FIELDS : []).map((field) => (
              <TextEditor key={field.key} field={field} value={text[field.key]} onSaved={reload} />
            ))}
          </div>
        )}

        {tab === "gambar" && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IMAGE_SLOTS.map((item) => (
              <ImageSlotEditor
                key={item.slot}
                slot={item.slot}
                group={item.group}
                label={item.label}
                imageUrl={images?.[item.slot] || ""}
                onSaved={reload}
              />
            ))}
          </div>
        )}

        {tab === "promo" && <PromoAdmin onChanged={reload} />}
      </div>
    </div>
  );
}

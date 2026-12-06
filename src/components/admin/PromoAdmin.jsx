import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { uploadSlotImage } from "@/components/admin/ImageSlotEditor";
import { Image } from "@/components/ui/image";
import { formatTanggalId } from "@/lib/content";

const fieldClass =
  "mt-1.5 w-full border border-[#EAD8C0] bg-white px-3.5 py-2.5 text-[13px] text-[#3E2723] outline-none transition focus:border-[#C5A059]";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]";

export default function PromoAdmin({ onChanged }) {
  const [items, setItems] = useState(null);
  const [draft, setDraft] = useState({ title: "", body: "", promo_date: "" });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ title: "", body: "", promo_date: "" });

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase
      .from("promos")
      .select("id, title, body, image_url, promo_date, active, created_at")
      .order("created_at", { ascending: false });
    if (loadError) {
      setError("Gagal memuat promo.");
      setItems([]);
      return;
    }
    setItems(data || []);
    onChanged?.();
  }, [onChanged]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      let image_url = "";
      if (file) {
        image_url = await uploadSlotImage(`promo-${Date.now()}`, file);
      }
      const { error: insertError } = await supabase.from("promos").insert({
        title: draft.title.trim(),
        body: draft.body.trim(),
        promo_date: draft.promo_date || null,
        image_url,
        active: true,
      });
      if (insertError) throw insertError;
      setDraft({ title: "", body: "", promo_date: "" });
      setFile(null);
      setPreview("");
      await load();
    } catch {
      setError("Gagal menambahkan promo. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  const toggleActive = async (item) => {
    setBusy(true);
    setError("");
    try {
      const { error: updateError } = await supabase
        .from("promos")
        .update({ active: !item.active })
        .eq("id", item.id);
      if (updateError) throw updateError;
      await load();
    } catch {
      setError("Gagal mengubah status promo.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item) => {
    setBusy(true);
    setError("");
    try {
      const { error: deleteError } = await supabase.from("promos").delete().eq("id", item.id);
      if (deleteError) throw deleteError;
      await load();
    } catch {
      setError("Gagal menghapus promo.");
    } finally {
      setBusy(false);
    }
  };

  const beginEdit = (item) => {
    setEditingId(item.id);
    setEditDraft({ title: item.title, body: item.body, promo_date: item.promo_date || "" });
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft({ title: "", body: "", promo_date: "" });
  };

  const saveEdit = async () => {
    if (!editingId || !editDraft.title.trim() || !editDraft.body.trim()) return;
    setBusy(true);
    setError("");
    try {
      const { error: updateError } = await supabase
        .from("promos")
        .update({
          title: editDraft.title.trim(),
          body: editDraft.body.trim(),
          promo_date: editDraft.promo_date || null,
        })
        .eq("id", editingId);
      if (updateError) throw updateError;
      cancelEdit();
      await load();
    } catch {
      setError("Gagal menyimpan perubahan promo.");
    } finally {
      setBusy(false);
    }
  };

  const pickFile = (event) => {
    const picked = event.target.files?.[0] || null;
    setFile(picked);
    setPreview(picked ? URL.createObjectURL(picked) : "");
    event.target.value = "";
  };

  return (
    <div className="mt-8">
      <form onSubmit={handleCreate} className="border border-[#EAD8C0] bg-[#FDFBF7] p-5 md:p-6">
        <h2 className="font-display text-[20px] text-[#3E2723]">Tambah promo / news</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Judul</span>
            <input
              type="text"
              required
              value={draft.title}
              onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
              className={fieldClass}
              placeholder="Contoh: Promo Ramadan, beli 2 gratis 1"
            />
          </label>
          <label className="block">
            <span className={labelClass}>Tanggal (opsional)</span>
            <input
              type="date"
              value={draft.promo_date}
              onChange={(event) => setDraft((prev) => ({ ...prev, promo_date: event.target.value }))}
              className={fieldClass}
            />
          </label>
          <label className="block md:col-span-2">
            <span className={labelClass}>Isi / detail</span>
            <textarea
              rows={3}
              required
              value={draft.body}
              onChange={(event) => setDraft((prev) => ({ ...prev, body: event.target.value }))}
              className={fieldClass}
              placeholder="Tulis detail promo atau kabar terbaru di sini…"
            />
          </label>
          <label className="block md:col-span-2">
            <span className={labelClass}>Gambar (opsional, maks 5 MB)</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={pickFile}
              className="mt-1.5 block w-full text-[12px] text-[#3E2723] file:mr-3 file:border file:border-[#C5A059] file:bg-white file:px-3 file:py-2 file:text-[10px] file:font-semibold file:uppercase file:tracking-[0.14em] file:text-[#3E2723]"
            />
            {preview && (
              <span className="mt-3 block h-32 w-full max-w-[280px] overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2]">
                <img src={preview} alt="Pratinjau promo" className="h-full w-full object-cover" />
              </span>
            )}
          </label>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="mt-4 inline-flex items-center gap-2 border border-[#3E2723] bg-[#C5A059] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:opacity-50"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          {busy ? "Menyimpan…" : "Tambahkan"}
        </button>
        {error && (
          <p role="alert" className="mt-3 flex items-start gap-1.5 border border-[#B3452F] bg-[#FBEAE4] p-2.5 text-[10.5px] leading-snug text-[#8E3524]">
            <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
      </form>

      <h2 className="font-display mt-10 text-[20px] text-[#3E2723]">Daftar promo &amp; news</h2>
      {items === null ? (
        <p className="mt-4 text-[13px] text-[#3E2723]/60">Memuat…</p>
      ) : items.length === 0 ? (
        <p className="mt-4 text-[13px] text-[#3E2723]/60">Belum ada promo atau news.</p>
      ) : (
        <ul className="mt-4 grid gap-4">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 border border-[#EAD8C0] bg-white p-4 sm:flex-row sm:items-center">
              <span className="block h-24 w-full shrink-0 overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2] sm:w-36">
                {item.image_url ? (
                  <Image src={item.image_url} alt={item.title} className="h-full w-full" fittingType="fill" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-[9px] uppercase tracking-[0.2em] text-[#9A6B2F]">
                    Tanpa gambar
                  </span>
                )}
              </span>
              <div className="min-w-0 flex-1">
                {editingId === item.id ? (
                  <div className="grid gap-3">
                    <label className="block">
                      <span className={labelClass}>Judul</span>
                      <input
                        type="text"
                        value={editDraft.title}
                        onChange={(event) => setEditDraft((prev) => ({ ...prev, title: event.target.value }))}
                        className={fieldClass}
                      />
                    </label>
                    <label className="block">
                      <span className={labelClass}>Tanggal</span>
                      <input
                        type="date"
                        value={editDraft.promo_date}
                        onChange={(event) => setEditDraft((prev) => ({ ...prev, promo_date: event.target.value }))}
                        className={fieldClass}
                      />
                    </label>
                    <label className="block">
                      <span className={labelClass}>Isi / detail</span>
                      <textarea
                        rows={3}
                        value={editDraft.body}
                        onChange={(event) => setEditDraft((prev) => ({ ...prev, body: event.target.value }))}
                        className={fieldClass}
                      />
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={saveEdit}
                        disabled={busy}
                        className="inline-flex items-center gap-2 border border-[#3E2723] bg-[#C5A059] px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2A1B18] disabled:opacity-50"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        Simpan perubahan
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        disabled={busy}
                        className="inline-flex items-center gap-2 border border-[#EAD8C0] px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#3E2723] disabled:opacity-50"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">
                      {item.promo_date ? formatTanggalId(item.promo_date) : "Tanpa tanggal"}
                    </p>
                    <h3 className="font-display mt-1 text-[17px] leading-tight text-[#3E2723]">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#3E2723]/65">{item.body}</p>
                    <span
                      className={
                        item.active
                          ? "mt-2 inline-block bg-[#F0F5EC] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#4A6B3A]"
                          : "mt-2 inline-block bg-[#F3EDE4] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8A7A66]"
                      }
                    >
                      {item.active ? "Tampil di website" : "Disembunyikan"}
                    </span>
                  </>
                )}
              </div>
              <div className="flex shrink-0 gap-2">
                {editingId !== item.id && (
                  <button
                    type="button"
                    onClick={() => beginEdit(item)}
                    disabled={busy}
                    aria-label={`Edit promo ${item.title}`}
                    className="grid h-9 w-9 place-items-center border border-[#EAD8C0] text-[#6B4A3F] transition-colors hover:border-[#C5A059] hover:text-[#9A6B2F] disabled:opacity-50"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleActive(item)}
                  disabled={busy || editingId === item.id}
                  className="border border-[#EAD8C0] px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#3E2723] transition-colors hover:border-[#C5A059] disabled:opacity-50"
                >
                  {item.active ? "Sembunyikan" : "Tampilkan"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  disabled={busy || editingId === item.id}
                  aria-label={`Hapus promo ${item.title}`}
                  className="grid h-9 w-9 place-items-center border border-[#EAD8C0] text-[#6B4A3F] transition-colors hover:border-[#B3452F] hover:text-[#B3452F] disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

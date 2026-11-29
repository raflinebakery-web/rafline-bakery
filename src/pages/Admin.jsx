import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, LogOut, RotateCcw, Save } from "lucide-react";
import { DEFAULT_CONTENT, mergeContent } from "@/lib/content-defaults";
import { CONTENT_QUERY_KEY, useSavedContent } from "@/lib/content";
import ContentFields from "@/components/admin/ContentFields";

const SECTIONS = [
  ["brand", "Identitas & Kontak"],
  ["images", "Logo & Foto Utama"],
  ["nav", "Menu Navigasi"],
  ["values", "Little Bakes, Lovely Moments"],
  ["signature", "The Heart of Rafline"],
  ["products", "Katalog Produk"],
  ["sliced", "Pilihan Penyajian (Roll Dipotong)"],
  ["order", "Cara Pesan"],
  ["footer", "Footer"],
];

const SESSION_KEY = ["admin-session"];

async function fetchSession() {
  const response = await fetch("/api/session", { cache: "no-store" });
  return response.json();
}

function LoginForm({ configured, onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (!response.ok) return setError(data.error || "Gagal masuk.");
    onSuccess();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-5">
      <form onSubmit={submit} className="w-full max-w-sm border border-[#EAD8C0] bg-white p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A6B2F]">Rafline Bakery</p>
        <h1 className="font-display mt-2 text-[28px] text-[#3E2723]">Panel Admin</h1>
        {configured ? (
          <>
            <label htmlFor="password" className="mt-6 block text-[12px] font-medium text-[#3E2723]/80">
              Kata sandi
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 w-full border border-[#EAD8C0] px-3 py-2.5 text-[14px] text-[#3E2723] outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
            />
            {error && (
              <p role="alert" className="mt-3 text-[12px] text-[#8E3524]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="mt-5 w-full bg-[#3E2723] py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDFBF7] transition-colors hover:bg-[#2A1B18] disabled:opacity-50"
            >
              {busy ? "Memeriksa…" : "Masuk"}
            </button>
          </>
        ) : (
          <p className="mt-5 text-[13px] leading-relaxed text-[#3E2723]/70">
            Kata sandi admin belum diatur. Tambahkan variabel <code className="font-mono">ADMIN_PASSWORD</code> di
            pengaturan Vars proyek, lalu muat ulang halaman ini.
          </p>
        )}
      </form>
    </main>
  );
}

function Editor({ onLogout }) {
  const queryClient = useQueryClient();
  const { data: saved } = useSavedContent();
  const [draft, setDraft] = useState(() => mergeContent(DEFAULT_CONTENT, saved));
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [dirty, setDirty] = useState(false);

  const updateSection = (key, next) => {
    setDraft((current) => ({ ...current, [key]: next }));
    setDirty(true);
  };

  const save = async () => {
    setStatus({ type: "busy", message: "Menyimpan…" });
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setStatus({ type: "error", message: data.error || "Gagal menyimpan." });
      if (response.status === 401) onLogout();
      return;
    }
    queryClient.setQueryData(CONTENT_QUERY_KEY, data);
    setDraft(mergeContent(DEFAULT_CONTENT, data));
    setDirty(false);
    setStatus({ type: "ok", message: "Tersimpan. Perubahan sudah tampil di website." });
  };

  const resetSection = (key) => {
    if (!window.confirm("Kembalikan bagian ini ke isi awal? Perubahan baru tersimpan setelah klik Simpan.")) return;
    updateSection(key, structuredClone(DEFAULT_CONTENT[key]));
  };

  const logout = async () => {
    await fetch("/api/session", { method: "DELETE" });
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#F6EEE0]">
      <header className="sticky top-0 z-20 border-b border-[#EAD8C0] bg-[#FDFBF7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9A6B2F]">Panel Admin</p>
            <h1 className="font-display text-[20px] leading-tight text-[#3E2723]">Edit Website</h1>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#EAD8C0] bg-white px-3 py-2 text-[11px] font-medium text-[#3E2723] hover:border-[#C5A059]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Lihat website
            </a>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 border border-[#EAD8C0] bg-white px-3 py-2 text-[11px] font-medium text-[#3E2723] hover:border-[#C5A059]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Keluar
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!dirty || status.type === "busy"}
              className="inline-flex items-center gap-1.5 bg-[#3E2723] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDFBF7] hover:bg-[#2A1B18] disabled:opacity-40"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Simpan
            </button>
          </div>
        </div>
        {status.message && (
          <p
            role="status"
            className={
              status.type === "error"
                ? "bg-[#FBEAE4] px-5 py-2 text-center text-[12px] text-[#8E3524]"
                : "bg-[#EEF3E6] px-5 py-2 text-center text-[12px] text-[#3F5B2A]"
            }
          >
            {status.message}
          </p>
        )}
      </header>

      <main className="mx-auto grid max-w-[960px] gap-4 px-5 py-6">
        <p className="text-[13px] leading-relaxed text-[#3E2723]/70">
          Ubah tulisan atau ganti foto di bawah, lalu klik <strong>Simpan</strong>. Foto yang diunggah langsung dipakai
          setelah disimpan.
        </p>
        {SECTIONS.map(([key, title]) => (
          <details key={key} className="group border border-[#EAD8C0] bg-[#FDFBF7]" open={key === "images"}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
              <span className="font-display text-[19px] text-[#3E2723]">{title}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A6B2F] group-open:hidden">Buka</span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#9A6B2F] group-open:inline">Tutup</span>
            </summary>
            <div className="border-t border-[#EAD8C0] px-5 py-5">
              <ContentFields value={draft[key]} path={`.${key}`} onChange={(next) => updateSection(key, next)} />
              <button
                type="button"
                onClick={() => resetSection(key)}
                className="mt-5 inline-flex items-center gap-1.5 text-[11px] text-[#6B4A3F] underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Kembalikan ke isi awal
              </button>
            </div>
          </details>
        ))}
      </main>
    </div>
  );
}

export default function Admin() {
  const queryClient = useQueryClient();
  const session = useQuery({ queryKey: SESSION_KEY, queryFn: fetchSession, retry: false });
  const content = useSavedContent();
  const refreshSession = () => queryClient.invalidateQueries({ queryKey: SESSION_KEY });

  if (session.isPending || content.isPending) {
    return <div className="min-h-screen bg-[#FDFBF7]" aria-busy="true" />;
  }

  if (!session.data?.authenticated) {
    return <LoginForm configured={session.data?.configured} onSuccess={refreshSession} />;
  }

  return <Editor onLogout={refreshSession} />;
}

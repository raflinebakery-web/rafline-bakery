import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { useAdminAuth } from "@/lib/AdminAuthContext";

const fieldClass =
  "mt-2 w-full border border-[#EAD8C0] bg-white px-4 py-3 text-[13px] text-[#3E2723] outline-none transition focus:border-[#C5A059]";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]";

export default function AdminLogin() {
  const { signIn, claimAdmin, adminExists, user } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [claimed, setClaimed] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      if (!adminExists) {
        await claimAdmin();
        setClaimed(true);
      }
    } catch (signInError) {
      setError(
        signInError?.message?.includes("Invalid login")
          ? "Email atau kata sandi salah."
          : "Gagal masuk. Silakan coba lagi."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleClaim = async () => {
    setBusy(true);
    setError("");
    try {
      await claimAdmin();
      setClaimed(true);
    } catch {
      setError("Gagal mengaktifkan admin. Silakan coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  // No admin account exists yet: the first person who signs in becomes admin.
  if (adminExists === false || (claimed && !adminExists)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-5">
        <div className="w-full max-w-[420px] border border-[#EAD8C0] bg-white p-8 text-center">
          <Lock className="mx-auto h-6 w-6 text-[#9A6B2F]" aria-hidden="true" />
          <h1 className="font-display mt-4 text-[24px] text-[#3E2723]">Aktifkan admin</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-[#3E2723]/70">
            Belum ada admin di website ini. Akun yang Anda pakai akan menjadi admin pertama dan hanya Anda yang
            dapat mengedit isi website.
          </p>
          {user ? (
            <button
              type="button"
              onClick={handleClaim}
              disabled={busy}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#3E2723] bg-[#C5A059] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:opacity-50"
            >
              {busy ? "Memproses…" : "Jadikan saya admin"}
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 text-left">
              <label className="block">
                <span className={labelClass}>Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={fieldClass}
                  placeholder="admin@raflinebakery.com"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Kata sandi (min. 6 karakter)</span>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={fieldClass}
                  placeholder="••••••••"
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-[#3E2723] bg-[#C5A059] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:opacity-50"
              >
                {busy ? "Memproses…" : "Daftar & jadikan admin"}
              </button>
            </form>
          )}
          {error && (
            <p role="alert" className="mt-4 flex items-start gap-1.5 border border-[#B3452F] bg-[#FBEAE4] p-2.5 text-left text-[10.5px] leading-snug text-[#8E3524]">
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}
          <Link
            to="/"
            className="mt-6 inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F] underline underline-offset-4"
          >
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-5">
      <div className="w-full max-w-[420px] border border-[#EAD8C0] bg-white p-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B4A3F] transition-colors hover:text-[#9A6B2F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Beranda
        </Link>
        <h1 className="font-display mt-6 text-[26px] text-[#3E2723]">Login Admin</h1>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[#3E2723]/65">
          Masuk untuk mengubah teks, foto, serta promo &amp; news di website RAFLINE BAKERY.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <label className="block">
            <span className={labelClass}>Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
              placeholder="admin@raflinebakery.com"
            />
          </label>
          <label className="block">
            <span className={labelClass}>Kata sandi</span>
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={fieldClass}
              placeholder="••••••••"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#3E2723] bg-[#C5A059] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:opacity-50"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {busy ? "Memproses…" : "Masuk"}
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-4 flex items-start gap-1.5 border border-[#B3452F] bg-[#FBEAE4] p-2.5 text-[10.5px] leading-snug text-[#8E3524]">
            <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

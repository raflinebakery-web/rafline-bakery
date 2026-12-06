import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { useAdminAuth } from "@/lib/AdminAuthContext";

const fieldClass =
  "mt-2 w-full border border-[#EAD8C0] bg-white px-4 py-3 text-[13px] text-[#3E2723] outline-none transition focus:border-[#C5A059]";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]";

export default function AdminLogin() {
  const { signIn, signUp, claimAdmin, adminExists, loading } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const isFirstAdmin = adminExists === false;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (isFirstAdmin) {
        await signUp(email.trim(), password);
        const claimed = await claimAdmin();
        if (!claimed) throw new Error("ADMIN_CLAIM_FAILED");
      } else {
        const result = await signIn(email.trim(), password);
        if (!result.isAdmin) throw new Error("NOT_ADMIN");
      }
      navigate("/admin/dashboard", { replace: true });
    } catch (authError) {
      const message = authError?.message || "";
      if (message === "EMAIL_CONFIRMATION_REQUIRED") {
        setError("Akun dibuat, tetapi email perlu dikonfirmasi sebelum dapat masuk.");
      } else if (message === "NOT_ADMIN") {
        setError("Akun ini bukan admin website RAFLINE BAKERY.");
      } else if (message === "ADMIN_CLAIM_FAILED") {
        setError("Admin sudah aktif. Silakan masuk kembali menggunakan akun admin.");
      } else if (message.toLowerCase().includes("invalid login")) {
        setError("Email atau kata sandi salah.");
      } else if (message.toLowerCase().includes("already registered")) {
        setError("Email tersebut sudah terdaftar. Gunakan tombol masuk setelah admin aktif.");
      } else {
        setError("Gagal memproses akun. Silakan periksa data dan coba lagi.");
      }
    } finally {
      setBusy(false);
    }
  };

  if (loading || adminExists === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#EAD8C0] border-t-[#9A6B2F]" />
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
        <Lock className="mt-7 h-6 w-6 text-[#9A6B2F]" aria-hidden="true" />
        <h1 className="font-display mt-4 text-[26px] text-[#3E2723]">
          {isFirstAdmin ? "Buat admin pertama" : "Login Admin"}
        </h1>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[#3E2723]/65">
          {isFirstAdmin
            ? "Buat akun admin pertama untuk mengelola teks, gambar, dan promo di website RAFLINE BAKERY."
            : "Masuk untuk mengubah teks, foto, serta promo & news di website RAFLINE BAKERY."}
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
          <label className="mt-5 block">
            <span className={labelClass}>Kata sandi</span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={fieldClass}
              placeholder="Minimal 6 karakter"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#3E2723] bg-[#C5A059] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:opacity-50"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {busy ? "Memproses…" : isFirstAdmin ? "Buat akun admin" : "Masuk"}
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

import { Link, useLocation } from "react-router-dom";

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FDFBF7] p-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <h1 className="font-display text-7xl text-[#C5A059]">404</h1>
        <h2 className="font-display text-2xl text-[#3E2723]">Halaman tidak ditemukan</h2>
        <p className="text-[14px] leading-relaxed text-[#3E2723]/70">
          Halaman <span className="font-medium text-[#3E2723]">{`"${pageName}"`}</span> tidak tersedia.
        </p>
        <Link
          to="/"
          className="inline-flex items-center border border-[#3E2723] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:bg-[#3E2723] hover:text-[#FDFBF7]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

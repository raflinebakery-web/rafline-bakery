import { useLocation } from 'react-router-dom';

export default function PageNotFound() {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#FDFBF7]">
            <div className="max-w-md w-full">
                <div className="text-center space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-7xl font-light text-[#C5A059]">404</h1>
                        <div className="h-0.5 w-16 bg-[#EAD8C0] mx-auto"></div>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl font-medium text-[#3E2723]">Halaman tidak ditemukan</h2>
                        <p className="text-[#3E2723]/70 leading-relaxed">
                            Halaman <span className="font-medium text-[#3E2723]">"{pageName}"</span> tidak tersedia di website ini.
                        </p>
                    </div>

                    <div className="pt-6">
                        <a
                            href="/"
                            className="inline-flex items-center px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] bg-[#C5A059] border border-[#3E2723] hover:bg-[#3E2723] hover:text-[#FDFBF7] transition-colors"
                        >
                            Kembali ke beranda
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

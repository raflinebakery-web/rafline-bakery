import { useState } from "react";
import { Archive, ChevronDown, Megaphone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { loadPromos, formatTanggalId } from "@/lib/content";
import { useAsyncData } from "@/hooks/useAsyncData";

function PromoItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border border-[#EAD8C0]/70 bg-[#FDFBF7]/95">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-stretch gap-4 p-4 text-left transition-colors hover:bg-[#F6EEE0]/60 md:p-5"
      >
        <span className="block h-20 w-24 shrink-0 overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2] md:h-24 md:w-32">
          {item.image_url ? (
            <img src={item.image_url} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <span className="flex h-full w-full items-center justify-center">
              <Megaphone className="h-5 w-5 text-[#C5A059]" aria-hidden="true" />
            </span>
          )}
        </span>
        <span className="flex min-w-0 flex-1 flex-col justify-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A6B2F]">
            {item.promo_date ? formatTanggalId(item.promo_date) : "Kabar Terbaru"}
          </span>
          <span className="font-display mt-1.5 text-[17px] leading-tight text-[#3E2723] md:text-[20px]">
            {item.title}
          </span>
        </span>
        <span className="flex items-center pr-1">
          <ChevronDown
            className={`h-4 w-4 text-[#9A6B2F] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="border-t border-[#EAD8C0]/70 px-4 py-4 text-[13px] leading-[1.75] whitespace-pre-line text-[#3E2723]/75 md:px-5">
            {item.body}
          </p>
        </div>
      </div>
    </article>
  );
}

function ArchiveItem({ item }) {
  return (
    <details className="group border-b border-[#EAD8C0]/70 py-4 first:border-t">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left marker:hidden">
        <span>
          <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">
            {item.promo_date ? formatTanggalId(item.promo_date) : "Kabar terdahulu"}
          </span>
          <span className="mt-1 block font-display text-[17px] text-[#3E2723]">{item.title}</span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-[#9A6B2F] transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <p className="mt-3 max-w-[680px] whitespace-pre-line pr-8 text-[12.5px] leading-[1.75] text-[#3E2723]/70">{item.body}</p>
    </details>
  );
}

export default function Promos() {
  const { data: promos, error } = useAsyncData(() => loadPromos(true), []);
  const latest = promos?.slice(0, 3) || [];
  const archive = promos?.slice(3) || [];

  return (
    <section id="promo" className="border-t border-[#EAD8C0] bg-[#FAF6EE] pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#C5A059] md:text-[10px]">Kabar Terbaru</p>
          <h1 className="font-display mt-4 text-[clamp(2.1rem,1.4rem_+_2.6vw,3.2rem)] leading-[1.1] text-[#3E2723]">
            Promo &amp; News
          </h1>
          <p className="mt-4 text-[13px] leading-relaxed text-[#3E2723]/70">
            Temukan promo, kabar dari dapur, dan cerita terbaru RAFLINE BAKERY. Ketuk kartu untuk membuka detailnya.
          </p>
        </Reveal>

        {error && (
          <p role="alert" className="mx-auto mt-10 max-w-[760px] border border-[#B3452F] bg-[#FBEAE4] p-4 text-center text-[12px] text-[#8E3524]">
            Promo &amp; news belum dapat dimuat. Silakan coba lagi nanti.
          </p>
        )}

        {!error && promos && promos.length === 0 && (
          <div className="mx-auto mt-10 max-w-[760px] border border-dashed border-[#D9C3A0] p-10 text-center">
            <Megaphone className="mx-auto h-6 w-6 text-[#C5A059]" aria-hidden="true" />
            <p className="mt-3 font-display text-[20px] text-[#3E2723]">Belum ada kabar terbaru</p>
            <p className="mt-2 text-[12.5px] text-[#3E2723]/65">Promo dan news baru akan tampil di halaman ini.</p>
          </div>
        )}

        {latest.length > 0 && (
          <Reveal delay={120} className="mx-auto mt-10 max-w-[760px]">
            <div className="space-y-3 md:space-y-4">
              {latest.map((item) => (
                <PromoItem key={item.id} item={item} />
              ))}
            </div>
          </Reveal>
        )}

        {archive.length > 0 && (
          <Reveal delay={180} className="mx-auto mt-14 max-w-[760px]">
            <div className="flex items-center gap-3 border-b border-[#D9C3A0] pb-4">
              <Archive className="h-4 w-4 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="font-display text-[24px] text-[#3E2723]">Archive Promo &amp; News</h2>
            </div>
            <div className="mt-1">
              {archive.map((item) => (
                <ArchiveItem key={item.id} item={item} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

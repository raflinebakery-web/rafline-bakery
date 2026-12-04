import { useState } from "react";
import { ChevronDown, Megaphone } from "lucide-react";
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
        <span className="block h-20 w-24 shrink-0 overflow-hidden border border-[#EAD8C0] bg-[#F1E5D2]">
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
          <span className="font-display mt-1.5 text-[17px] leading-tight text-[#3E2723] md:text-[19px]">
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

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-[#EAD8C0]/70 px-4 py-4 text-[13px] leading-[1.75] whitespace-pre-line text-[#3E2723]/75 md:px-5">
            {item.body}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Promos() {
  const { data: promos, error } = useAsyncData(() => loadPromos(true), []);

  if (error || !promos || promos.length === 0) return null;

  return (
    <section id="promo" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[620px] text-center">
          <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#C5A059] md:text-[10px]">Kabar Terbaru</p>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,1.3rem_+_2.2vw,3rem)] leading-[1.1] text-[#3E2723]">
            Promo &amp; News
          </h2>
          <p className="mt-4 text-[13px] leading-relaxed text-[#3E2723]/70">
            Info promo dan kabar terbaru dari RAFLINE BAKERY. Ketuk salah satu untuk membaca detailnya.
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-10 max-w-[760px]">
          <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1.5 md:space-y-4">
            {promos.map((item) => (
              <PromoItem key={item.id} item={item} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

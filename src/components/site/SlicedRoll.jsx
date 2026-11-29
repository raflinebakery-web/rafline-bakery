import PhotoFrame from "@/components/site/PhotoFrame";
import { useContent } from "@/lib/content";
import { formatRupiah } from "@/lib/site";

export default function SlicedRoll() {
  const { sliced } = useContent();

  return (
    <div className="grid gap-px border border-[#EAD8C0] bg-[#EAD8C0] md:grid-cols-[1.1fr_0.9fr]">
      <PhotoFrame
        src={sliced.image}
        alt={`Roll cake ${sliced.caption.toLowerCase()}`}
        caption={sliced.caption}
        slotLabel="Roll cake potongan"
        className="aspect-[16/10] md:aspect-auto md:min-h-[280px]"
      />

      <div className="flex flex-col justify-center bg-white p-7 md:p-10">
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9A6B2F]">{sliced.kicker}</p>
        <h3 className="font-display mt-4 text-[26px] leading-tight text-[#3E2723] md:text-[32px]">{sliced.title}</h3>
        <p className="mt-4 text-[13.5px] leading-relaxed text-[#3E2723]/70">{sliced.copy}</p>
        <p className="mt-5 inline-flex items-baseline gap-2 border-t border-[#EAD8C0] pt-4 text-[11px] uppercase tracking-[0.16em] text-[#6B4A3F]">
          {sliced.feeLabel}
          <span className="text-[13px] font-semibold normal-case tracking-normal text-[#3E2723]">+{formatRupiah(sliced.fee)}</span>
        </p>
      </div>
    </div>
  );
}

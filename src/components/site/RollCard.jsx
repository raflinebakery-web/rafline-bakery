import { ArrowUpRight } from "lucide-react";
import PhotoFrame from "@/components/site/PhotoFrame";
import { formatRupiah } from "@/lib/site";

export default function RollCard({ product, ctaLabel }) {
  return (
    <article className="group flex h-full flex-col border border-[#EAD8C0] bg-white transition-colors duration-500 hover:border-[#C5A059]">
      <div className="grid grid-cols-2 gap-px bg-[#EAD8C0]">
        {product.photos.map((photo) => (
          <PhotoFrame
            key={photo.slot}
            src={photo.image}
            alt={`${product.name} ${photo.caption}`}
            caption={photo.caption}
            className="aspect-[4/5]"
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#9A6B2F]">{product.kicker}</span>
        <h3 className="font-display mt-3 text-[26px] leading-tight text-[#3E2723] md:text-[30px]">{product.name}</h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#3E2723]/70">{product.description}</p>

        <ul className="mt-5 divide-y divide-[#EAD8C0] border-y border-[#EAD8C0]">
          {product.variants.map((variant) => (
            <li key={variant.id} className="flex items-baseline justify-between gap-4 py-2.5">
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#6B4A3F]">{variant.label}</span>
              <span className="text-[12.5px] font-semibold text-[#3E2723]">{formatRupiah(variant.price)}</span>
            </li>
          ))}
        </ul>

        <a
          href="#pesan"
          className="mt-auto inline-flex items-center gap-2 border-t border-[#EAD8C0] pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:text-[#9A6B2F] md:mt-7"
        >
          {ctaLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

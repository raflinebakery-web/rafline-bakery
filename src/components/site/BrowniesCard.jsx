import { ArrowUpRight } from "lucide-react";
import PhotoFrame from "@/components/site/PhotoFrame";
import { formatRupiah } from "@/lib/site";

export default function BrowniesCard({ product, ctaLabel }) {
  if (!product) return null;

  return (
    <article className="group border border-[#EAD8C0] bg-white transition-colors duration-500 hover:border-[#C5A059]">
      <div className="grid gap-px bg-[#EAD8C0] sm:grid-cols-2">
        {product.photos.map((photo) => (
          <PhotoFrame
            key={photo.slot}
            src={photo.image}
            alt={`${product.name} ${photo.caption}`}
            caption={photo.caption}
            slotLabel={`${product.name} ${photo.caption}`}
            className="aspect-[3/2]"
          />
        ))}
      </div>

      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-9">
        <div className="max-w-[560px]">
          <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#9A6B2F]">{product.kicker}</span>
          <h3 className="font-display mt-3 text-[26px] leading-tight text-[#3E2723] md:text-[30px]">{product.name}</h3>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#3E2723]/70">{product.description}</p>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
            {product.variants.map((variant) => (
              <li key={variant.id} className="flex items-baseline gap-2.5">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B4A3F]">{variant.label}</span>
                <span className="text-[12.5px] font-semibold text-[#3E2723]">{formatRupiah(variant.price)}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#pesan"
          className="inline-flex shrink-0 items-center gap-2 border-t border-[#EAD8C0] pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:text-[#9A6B2F] md:border-none md:pt-0"
        >
          {ctaLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

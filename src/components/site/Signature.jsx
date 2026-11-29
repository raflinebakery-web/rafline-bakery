import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useContent } from "@/lib/content";

export default function Signature() {
  const { images, signature } = useContent();

  return (
    <section id="heart-of-rafline" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal className="relative">
          <div className="absolute -bottom-3 -left-3 hidden h-full w-full border border-[#C5A059]/60 md:block" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden bg-[#EAD8C0]">
            <Image
              src={images.craft}
              alt={signature.imageAlt}
              className="h-full w-full object-cover"
              fittingType="fill"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-[14px] font-medium uppercase tracking-[0.18em] text-[#9A6B2F]">{signature.kicker}</p>
          <div className="mt-4 h-px w-16 bg-[#C5A059]" aria-hidden="true" />
          <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-[#3E2723]/75">
            <p>{signature.paragraphOne}</p>
            <p>{signature.paragraphTwo}</p>
            <p className="text-[#3E2723]/60 italic">{signature.quote}</p>
          </div>
          <p className="font-display mt-8 text-lg tracking-[0.18em] text-[#3E2723]">{signature.signoff}</p>
        </Reveal>
      </div>
    </section>
  );
}

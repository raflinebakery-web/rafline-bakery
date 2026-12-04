import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useSiteContent } from "@/lib/SiteContentContext";
import { IMAGES } from "@/lib/site";

export default function Signature() {
  const { text, images } = useSiteContent();

  const paragraphs = String(text?.signature_body || "").split("\n");
  const last = paragraphs.length > 1 ? paragraphs[paragraphs.length - 1] : null;
  const main = last ? paragraphs.slice(0, -1) : paragraphs;

  return (
    <section id="heart-of-rafline" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal className="relative">
          <div className="absolute -bottom-3 -left-3 hidden h-full w-full border border-[#C5A059]/60 md:block" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden bg-[#EAD8C0]">
            <Image
              src={images.signature || IMAGES.craft}
              alt="Tangan memanggang menggulung sponge cake di atas kertas roti dengan taburan kakao"
              className="h-full w-full object-cover"
              fittingType="fill"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-[14px] font-medium uppercase tracking-[0.18em] text-[#9A6B2F]">
            {text?.signature_kicker || "The Heart of Rafline"}
          </p>
          <div className="mt-4 h-px w-16 bg-[#C5A059]" aria-hidden="true" />
          <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-[#3E2723]/75">
            {main.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {last && <p className="text-[#3E2723]/60 italic">{last}</p>}
          </div>
          <p className="font-display mt-8 text-lg tracking-[0.18em] text-[#3E2723]">
            {text?.signature_footer || "RAFLINE BAKERY"}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

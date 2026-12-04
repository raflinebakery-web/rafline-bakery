import { Sparkles, Wheat, Gift } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { useSiteContent } from "@/lib/SiteContentContext";
import { parseValues } from "@/lib/content";

const ICONS = [Sparkles, Wheat, Gift];

export default function Values() {
  const { text } = useSiteContent();
  const heading = text?.values_heading || "Little Bakes, Lovely Moments";
  const values = parseValues(text?.values_items).slice(0, 3);

  return (
    <section id="top" className="bg-[#FDFBF7] pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="font-display text-[clamp(2.1rem,1.4rem_+_2.6vw,3.2rem)] leading-[1.1] text-[#3E2723]">{heading}</h2>
        </div>
        <div className="grid gap-10 border-t border-[#EAD8C0] pt-12 md:grid-cols-3 md:gap-12 md:pt-14">
          {values.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal key={`${item.title}-${index}`} delay={index * 100}>
                <Icon className="h-5 w-5 text-[#9A6B2F]" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="font-display mt-4 text-[22px] text-[#3E2723]">{item.title}</h3>
                <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-[#3E2723]/70">{item.copy}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useSiteContent } from "@/lib/SiteContentContext";
import { UPCOMING, waLink } from "@/lib/site";

export default function ComingSoon() {
  const { images } = useSiteContent();
  const upcoming = UPCOMING.map((item) => ({
    ...item,
    image:
      item.id === "cake" ? images.coming_cake || item.image : item.id === "bread" ? images.coming_bread || item.image : item.image,
  }));

  return (
    <section id="cake-bread" className="bg-[#2A1B18] py-20 text-[#FDFBF7] md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[600px]">
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#C5A059] md:text-[10px]">Berikutnya</p>
            <h2 className="font-display mt-4 text-[clamp(2rem,1.4rem_+_2.4vw,3.25rem)] leading-[1.08] text-[#FDFBF7]">
              Cake &amp; Bread, babak selanjutnya
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-[380px]">
            <p className="text-[13.5px] leading-relaxed text-[#FDFBF7]/70">
              Kami sedang menyiapkan lini cake dan bread. Sampaikan kebutuhan Anda lebih dulu — kami akan mengabari saat
              sudah tersedia.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {upcoming.map((item, index) => (
            <Reveal key={item.id} delay={index * 120}>
              <div className="group relative overflow-hidden">
                <div className="aspect-[5/4] overflow-hidden bg-[#3E2723]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                    fittingType="fill"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1B18] via-[#2A1B18]/25 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <span className="inline-block border border-[#C5A059]/70 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#C5A059]">
                    Dalam pengembangan
                  </span>
                  <h3 className="font-display mt-3 text-[28px] text-[#FDFBF7] md:text-[32px]">{item.title}</h3>
                  <p className="mt-1.5 max-w-[380px] text-[13px] leading-relaxed text-[#FDFBF7]/75">{item.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <a
            href={waLink("Halo RAFLINE BAKERY, saya ingin bertanya soal rencana cake & bread.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 border border-[#C5A059] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059] transition-colors hover:bg-[#C5A059] hover:text-[#2A1B18] md:mt-12"
          >
            Tanya lebih dulu
          </a>
        </Reveal>
      </div>
    </section>
  );
}
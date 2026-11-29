import RollCard from "@/components/site/RollCard";
import SlicedRoll from "@/components/site/SlicedRoll";
import BrowniesCard from "@/components/site/BrowniesCard";
import Reveal from "@/components/site/Reveal";
import { useContent } from "@/lib/content";

export default function Products() {
  const { products } = useContent();
  const rolls = products.items.filter((item) => item.type === "roll");
  const brownies = products.items.find((item) => item.type === "brownies");

  return (
    <section id="produk" className="border-t border-[#EAD8C0] bg-[#FDFBF7] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="max-w-[560px]">
          <p className="font-medium uppercase tracking-[0.34em] text-[#9A6B2F] text-lg md:text-lg">{products.kicker}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-7">
          {rolls.map((product, index) =>
          <Reveal key={product.id} delay={index * 110} className="h-full">
              <RollCard product={product} ctaLabel={products.ctaLabel} />
            </Reveal>
          )}
        </div>

        <Reveal className="mt-6 md:mt-7">
          <SlicedRoll />
        </Reveal>

        <Reveal className="mt-6 md:mt-7">
          <BrowniesCard product={brownies} ctaLabel={products.ctaLabel} />
        </Reveal>
      </div>
    </section>);

}

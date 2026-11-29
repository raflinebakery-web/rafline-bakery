import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import { useContent } from "@/lib/content";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { brand, images, nav } = useContent();
  const NAV_LINKS = navLinks(nav);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-[#EAD8C0] bg-[#FDFBF7]/95 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-24 w-full max-w-[1280px] items-center justify-between px-5 md:h-28 md:px-8">
        <a href="#top" className="group flex items-center gap-3 md:gap-4">
          <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full md:h-[104px] md:w-[104px]">
            <Image
              src={images.logo}
              alt={`Logo ${brand.nameFirst} ${brand.nameSecond}`}
              className="h-full w-full rounded-full object-cover"
              fittingType="fill"
            />
          </span>
          <span className="font-display whitespace-nowrap text-[15px] uppercase leading-none tracking-[0.14em] text-[#3E2723] md:text-[22px] md:tracking-[0.18em]">
            {brand.nameFirst} <span className="text-[#9A6B2F]">{brand.nameSecond}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#3E2723]/75 transition-colors hover:text-[#9A6B2F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#EAD8C0] text-[#3E2723] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#EAD8C0] bg-[#FDFBF7] px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#EAD8C0]/70 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#3E2723]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

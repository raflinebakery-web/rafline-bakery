import { Instagram, Music2, MessageCircle } from "lucide-react";
import { BRAND, IMAGES, NAV_LINKS, waLink } from "@/lib/site";
import { useSiteContent } from "@/lib/SiteContentContext";
import { Image } from "@/components/ui/image";

export default function Footer() {
  const { text, images } = useSiteContent();
  return (
    <footer className="bg-[#2A1B18] py-14 text-[#FDFBF7] md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={images.logo || IMAGES.logo}
                alt="Logo RAFLINE BAKERY"
                className="h-20 w-20 shrink-0 rounded-full"
                fittingType="fill"
              />
              <span className="font-display whitespace-nowrap text-[17px] uppercase leading-none tracking-[0.16em] text-[#FDFBF7] md:text-[20px]">
                RAFLINE <span className="text-[#C5A059]">BAKERY</span>
              </span>
            </div>
            <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-[#FDFBF7]/60">
              {text?.footer_about ||
              "Roll cake dan fudgy brownies dengan bahan pilihan, untuk meja makan keluarga maupun hadiah istimewa."}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#C5A059]">Jelajahi</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[12.5px] text-[#FDFBF7]/70 transition-colors hover:text-[#C5A059]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#C5A059]">Terhubung</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#FDFBF7]/70 transition-colors hover:text-[#C5A059]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  @raflinebakery
                </a>
              </li>
              <li>
                <a
                  href={BRAND.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#FDFBF7]/70 transition-colors hover:text-[#C5A059]"
                >
                  <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                  TikTok @raflinebakery
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12.5px] text-[#FDFBF7]/70 transition-colors hover:text-[#C5A059]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  +62 815-1747-3724
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#FDFBF7]/15 pt-6 text-[10.5px] uppercase tracking-[0.18em] text-[#FDFBF7]/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} RAFLINE BAKERY</p>

        </div>
      </div>
    </footer>
  );
}
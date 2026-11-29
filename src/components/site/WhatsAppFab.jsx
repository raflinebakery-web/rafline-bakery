import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";
import { useContent } from "@/lib/content";

export default function WhatsAppFab() {
  const { brand } = useContent();

  return (
    <a
      href={waLink(brand.whatsappNumber, brand.whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan RAFLINE BAKERY via WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center rounded-full border border-[#3E2723]/20 bg-[#C5A059] text-[#2A1B18] shadow-[0_10px_30px_-8px_rgba(62,39,35,0.55)] transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723] motion-reduce:transition-none md:bottom-8 md:right-8"
      style={{ width: "3.25rem", height: "3.25rem", animation: "rk-fab 3.6s ease-in-out infinite" }}
    >
      <style>{`
        @keyframes rk-fab {
          0%, 100% { box-shadow: 0 10px 30px -8px rgba(62,39,35,0.55), 0 0 0 0 rgba(197,160,89,0.45); }
          50% { box-shadow: 0 10px 30px -8px rgba(62,39,35,0.55), 0 0 0 10px rgba(197,160,89,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          a[aria-label^="Pesan RAFLINE"] { animation: none !important; }
        }
      `}</style>
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}

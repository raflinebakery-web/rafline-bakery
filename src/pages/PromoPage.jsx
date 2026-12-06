import Navbar from "@/components/site/Navbar";
import Promos from "@/components/site/Promos";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { SiteContentProvider } from "@/lib/SiteContentContext";

export default function PromoPage() {
  return (
    <SiteContentProvider>
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <main>
          <Promos />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </SiteContentProvider>
  );
}

import Navbar from "@/components/site/Navbar";
import Products from "@/components/site/Products";
import Signature from "@/components/site/Signature";
import Values from "@/components/site/Values";
import OrderCta from "@/components/site/OrderCta";
import ComingSoon from "@/components/site/ComingSoon";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { SiteContentProvider } from "@/lib/SiteContentContext";

export default function Home() {
  return (
    <SiteContentProvider>
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <main>
          <Values />
          <Signature />
          <Products />
          <OrderCta />
          <ComingSoon />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </SiteContentProvider>
  );
}

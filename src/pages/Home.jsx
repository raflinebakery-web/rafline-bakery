import Navbar from "@/components/site/Navbar";
import Products from "@/components/site/Products";
import Signature from "@/components/site/Signature";
import Values from "@/components/site/Values";
import OrderCta from "@/components/site/OrderCta";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { ContentProvider } from "@/lib/content";

export default function Home() {
  return (
    <ContentProvider>
      <div className="min-h-screen bg-[#FDFBF7]">
        <Navbar />
        <main>
          <Values />
          <Signature />
          <Products />
          <OrderCta />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </ContentProvider>
  );
}

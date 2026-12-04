import { useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import OrderDateField from "@/components/site/OrderDateField";
import { useSiteContent } from "@/lib/SiteContentContext";
import { formatRupiah, formatTanggal, PRODUCTS, SLICING_FEE, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fieldClass = "mt-2 w-full border border-[#EAD8C0] bg-white px-4 py-3 text-[13px] text-[#3E2723] outline-none transition focus:border-[#C5A059]";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]";

export default function OrderCta() {
  const { text } = useSiteContent();
  const [productId, setProductId] = useState("");
  const [variantId, setVariantId] = useState("");
  const [sliced, setSliced] = useState(false);
  const [quantity, setQuantity] = useState("1");
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [method, setMethod] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(null);
  const [addressDetail, setAddressDetail] = useState("");
  const [kelurahan, setKelurahan] = useState("");
  const [kecamatan, setKecamatan] = useState("");
  const [provinsi, setProvinsi] = useState("");
  const [notes, setNotes] = useState("");

  const product = PRODUCTS.find((item) => item.id === productId);
  const isRoll = product?.type === "roll";
  const variant = product?.variants.find((item) => item.id === variantId);

  const quantityNumber = Math.max(0, Math.floor(Number(quantity) || 0));
  const slicingFee = isRoll && sliced ? SLICING_FEE : 0;
  const unitPrice = (variant?.price || 0) + slicingFee;
  const subtotal = unitPrice * quantityNumber;
  const serving = isRoll ? sliced ? "Dipotong 10 pcs & kemasan individual" : "Roll utuh" : null;

  const isDelivery = method === "kirim";
  const addressComplete = Boolean(
    addressDetail.trim() && kelurahan.trim() && kecamatan.trim() && provinsi.trim()
  );

  const ready = Boolean(
    product &&
    variant &&
    quantityNumber > 0 &&
    customerName.trim() &&
    whatsapp.trim() &&
    deliveryDate && (
    isDelivery ? addressComplete : method === "ambil")
  );

  const message = [
  "Halo RAFLINE BAKERY, saya ingin memesan:",
  "",
  `Nama: ${customerName.trim()}`,
  `Nomor WhatsApp: ${whatsapp.trim()}`,
  `Produk: ${product?.name || "-"}`,
  `${isRoll ? "Varian" : "Ukuran"}: ${variant?.label || "-"}`,
  ...(serving ? [`Penyajian: ${serving}`] : []),
  `Jumlah: ${quantityNumber}`,
  `Harga satuan: ${formatRupiah(unitPrice)}`,
  `Estimasi subtotal: ${formatRupiah(subtotal)}`,
  `Cara pesanan: ${isDelivery ? "Produk dikirimkan" : "Produk diambil"}`,
  `Tanggal ${isDelivery ? "dikirim" : "diambil"}: ${formatTanggal(deliveryDate)}`,
  ...(isDelivery ?
  [
  `Alamat pengiriman: ${addressDetail.trim()}`,
  `Kelurahan: ${kelurahan.trim()}`,
  `Kecamatan: ${kecamatan.trim()}`,
  `Provinsi: ${provinsi.trim()}`] :

  []),
  ...(notes.trim() ? [`Catatan: ${notes.trim()}`] : []),
  "",
  "Estimasi di atas belum termasuk ongkos kirim. Mohon konfirmasi ketersediaan, ongkos kirim, dan jadwal pemesanan. Terima kasih."].
  join("\n");

  const handleProductChange = (event) => {
    setProductId(event.target.value);
    setVariantId("");
    setSliced(false);
  };

  return (
    <section id="pesan" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="font-medium uppercase tracking-[0.34em] text-[#9A6B2F] text-lg md:text-lg">Cara Pesan</p>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,1.3rem_+_2.2vw,3rem)] leading-[1.1] text-[#3E2723]">
            {text?.order_heading || "Pilih favoritmu, pesan dengan mudah."}
          </h2>
          <p className="mt-4 text-[13px] leading-relaxed text-[#3E2723]/70">
            {text?.order_intro ||
            "Isi pilihan di bawah. Total harga dihitung otomatis, lalu rangkuman pesanan dikirim melalui WhatsApp RAFLINE BAKERY."}
          </p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[980px] gap-8 md:mt-14 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="border border-[#EAD8C0] bg-[#FDFBF7] p-6 md:p-9">
              <div className="mb-7 flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#9A6B2F]" />
                <h3 className="font-display text-[25px] text-[#3E2723]">Detail Pesanan</h3>
              </div>

              <div className="grid gap-5">
                <label className="block">
                  <span className={labelClass}>Pilih produk</span>
                  <select value={productId} onChange={handleProductChange} className={fieldClass}>
                    <option value="">Pilih produk</option>
                    {PRODUCTS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </label>

                {product &&
                <>
                    <label className="block">
                      <span className={labelClass}>{isRoll ? "Pilihan varian" : "Ukuran brownies"}</span>
                      <select value={variantId} onChange={(event) => setVariantId(event.target.value)} className={fieldClass}>
                        <option value="">Pilih {isRoll ? "varian" : "ukuran"}</option>
                        {product.variants.map((item) =>
                      <option key={item.id} value={item.id}>
                            {item.label} — {formatRupiah(item.price)}
                          </option>
                      )}
                      </select>
                    </label>

                    {isRoll &&
                  <label className="flex cursor-pointer items-start gap-3 border border-[#EAD8C0] bg-white px-4 py-3.5">
                        <input
                      type="checkbox"
                      checked={sliced}
                      onChange={(event) => setSliced(event.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#9A6B2F]" />
                    
                        <span>
                          <span className="block text-[12px] font-semibold text-[#3E2723]">
                            Potong jadi 10 pcs & kemasan individual
                          </span>
                          <span className="mt-0.5 block text-[10.5px] uppercase tracking-[0.14em] text-[#9A6B2F]">
                            Tambahan {formatRupiah(SLICING_FEE)}
                          </span>
                        </span>
                      </label>
                  }
                  </>
                }

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>Jumlah</span>
                    <input type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} className={fieldClass} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Nama pemesan</span>
                    <input type="text" value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Nama Anda" className={fieldClass} />
                  </label>
                </div>

                <label className="block">
                  <span className={labelClass}>Nomor WhatsApp</span>
                  <input type="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="08xx xxxx xxxx" className={fieldClass} />
                </label>

                <div>
                  <span className={labelClass}>Cara pengambilan / pengiriman</span>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {[
                    { id: "ambil", label: "Produk diambil", copy: "Ambil langsung di RAFLINE BAKERY" },
                    { id: "kirim", label: "Produk dikirimkan", copy: "Dikirim ke alamat Anda" }].
                    map((option) =>
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMethod(option.id)}
                      className={cn(
                        "border px-4 py-3.5 text-left transition",
                        method === option.id ?
                        "border-[#C5A059] bg-[#FAF6EE]" :
                        "border-[#EAD8C0] bg-white hover:border-[#C5A059]/60"
                      )}>
                      
                        <span className="block text-[12px] font-semibold text-[#3E2723]">{option.label}</span>
                        <span className="mt-0.5 block text-[10.5px] leading-relaxed text-[#3E2723]/60">{option.copy}</span>
                      </button>
                    )}
                  </div>
                </div>

                {method &&
                <OrderDateField
                  label={isDelivery ? "Tanggal dikirim" : "Tanggal diambil"}
                  value={deliveryDate}
                  onChange={setDeliveryDate} />

                }

                {isDelivery &&
                <div className="grid gap-5 border border-[#EAD8C0] bg-white p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]">Alamat pengiriman</p>
                    <label className="block">
                      <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#3E2723]/60">Alamat lengkap</span>
                      <textarea
                      rows="2"
                      value={addressDetail}
                      onChange={(event) => setAddressDetail(event.target.value)}
                      placeholder="Nama jalan, nomor rumah, RT/RW, kode pos"
                      className={fieldClass} />
                    
                    </label>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {[
                    { label: "Kelurahan", value: kelurahan, setter: setKelurahan },
                    { label: "Kecamatan", value: kecamatan, setter: setKecamatan },
                    { label: "Provinsi", value: provinsi, setter: setProvinsi }].
                    map((field) =>
                    <label key={field.label} className="block">
                          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#3E2723]/60">{field.label}</span>
                          <input
                        type="text"
                        value={field.value}
                        onChange={(event) => field.setter(event.target.value)}
                        placeholder={field.label}
                        className={fieldClass} />
                      
                        </label>
                    )}
                    </div>
                  </div>
                }

                <label className="block">
                  <span className={labelClass}>Catatan tambahan (opsional)</span>
                  <textarea rows="3" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Contoh: pertanyaan jadwal atau detail pesanan lainnya" className={fieldClass} />
                </label>

                <div className="border border-[#EAD8C0] bg-[#FAF6EE] p-5">
                  {variant ?
                  <div className="grid gap-2.5 text-[12px] text-[#3E2723]/75">
                      <div className="flex items-baseline justify-between gap-4">
                        <span>{product.name} — {variant.label}</span>
                        <span className="whitespace-nowrap font-semibold text-[#3E2723]">{formatRupiah(variant.price)}</span>
                      </div>
                      {slicingFee > 0 &&
                    <div className="flex items-baseline justify-between gap-4">
                          <span>Potong 10 pcs & kemasan individual</span>
                          <span className="whitespace-nowrap font-semibold text-[#3E2723]">+{formatRupiah(slicingFee)}</span>
                        </div>
                    }
                      <div className="flex items-baseline justify-between gap-4">
                        <span>{formatRupiah(unitPrice)} × {quantityNumber || 0}</span>
                        <span className="whitespace-nowrap font-semibold text-[#3E2723]">{formatRupiah(subtotal)}</span>
                      </div>
                      <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-[#EAD8C0] pt-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]">Estimasi total</span>
                        <span className="font-display text-[24px] leading-none text-[#3E2723]">{formatRupiah(subtotal)}</span>
                      </div>
                      <p className="text-[10.5px] leading-relaxed text-[#3E2723]/55">Belum termasuk ongkos kirim.</p>
                    </div> :

                  <p className="text-[11.5px] leading-relaxed text-[#3E2723]/60">
                      Pilih produk dan variannya untuk melihat kalkulasi harga.
                    </p>
                  }
                </div>

                <button
                  type="button"
                  disabled={!ready}
                  onClick={() => window.open(waLink(message), "_blank", "noopener,noreferrer")}
                  className="inline-flex w-full items-center justify-center gap-2.5 border border-[#3E2723] bg-[#C5A059] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition hover:bg-[#3E2723] hover:text-[#FDFBF7] disabled:cursor-not-allowed disabled:opacity-45">
                  
                  <MessageCircle className="h-4 w-4" />
                  Pesan via WhatsApp
                </button>
                <p className="text-center text-[10px] leading-relaxed text-[#3E2723]/55">
                  Harga belum termasuk ongkos kirim. Ketersediaan dan jadwal dikonfirmasi oleh tim RAFLINE.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-[#EAD8C0] bg-[#FDFBF7] p-6 md:p-8">
              <h3 className="font-display text-[25px] text-[#3E2723]">Langkah berikutnya</h3>
              <ol className="mt-7 grid gap-6">
                {[
                ["01", "Pilih produk", "Tentukan varian, ukuran, penyajian, dan jumlah."],
                ["02", "Cek estimasi", "Total harga dihitung otomatis, belum termasuk ongkos kirim."],
                ["03", "Konfirmasi", "Kami akan mengonfirmasi ketersediaan, ongkos kirim, dan jadwal."]].
                map(([number, title, copy]) =>
                <li key={number} className="flex gap-4">
                    <span className="font-display text-[15px] tracking-[0.16em] text-[#C5A059]">{number}</span>
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3E2723]">{title}</h4>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#3E2723]/65">{copy}</p>
                    </div>
                  </li>
                )}
              </ol>
              <div className="mt-8 border-t border-[#EAD8C0] pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B4A3F]">WhatsApp pemesanan</p>
                <p className="mt-2 text-[13px] text-[#3E2723]">+62 815-1747-3724</p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#3E2723]/55">
                  Pesanan belum otomatis dibayar atau dikonfirmasi sampai tim RAFLINE membalas pesan Anda.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}
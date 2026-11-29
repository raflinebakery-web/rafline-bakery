import ImageField from "@/components/admin/ImageField";

const LABELS = {
  nameFirst: "Nama (bagian 1)",
  nameSecond: "Nama (bagian 2, warna emas)",
  whatsappNumber: "Nomor WhatsApp (format 62…)",
  whatsappDisplay: "Nomor WhatsApp (tampilan)",
  whatsappGreeting: "Pesan pembuka WhatsApp",
  instagramUrl: "Link Instagram",
  instagramLabel: "Teks Instagram",
  tiktokUrl: "Link TikTok",
  tiktokLabel: "Teks TikTok",
  logo: "Logo",
  craft: "Foto utama (The Heart of Rafline)",
  home: "Menu Beranda",
  products: "Menu Produk",
  order: "Menu Cara Pesan",
  heading: "Judul",
  items: "Daftar",
  title: "Judul",
  copy: "Deskripsi",
  kicker: "Label kecil",
  imageAlt: "Deskripsi foto (untuk aksesibilitas)",
  paragraphOne: "Paragraf 1",
  paragraphTwo: "Paragraf 2",
  quote: "Kutipan",
  signoff: "Tanda tangan",
  ctaLabel: "Teks tombol",
  name: "Nama produk",
  description: "Deskripsi",
  variants: "Varian & harga",
  label: "Nama varian",
  price: "Harga (Rp)",
  photos: "Foto produk",
  caption: "Keterangan foto",
  image: "Foto",
  feeLabel: "Teks biaya potong",
  fee: "Biaya potong (Rp)",
  intro: "Paragraf pembuka",
  buttonLabel: "Teks tombol",
  disclaimer: "Catatan di bawah tombol",
  stepsTitle: "Judul langkah",
  steps: "Langkah",
  contactLabel: "Label kontak",
  contactNote: "Catatan kontak",
  exploreLabel: "Judul kolom menu",
  connectLabel: "Judul kolom kontak",
  copyright: "Teks hak cipta",
};

const HIDDEN_KEYS = new Set(["id", "type", "slot"]);
const IMAGE_KEYS = new Set(["image", "logo", "craft"]);
const LONG_KEYS = new Set(["copy", "description", "paragraphOne", "paragraphTwo", "intro", "whatsappGreeting", "contactNote", "disclaimer", "quote"]);

const inputClass =
  "w-full border border-[#EAD8C0] bg-white px-3 py-2 text-[13px] text-[#3E2723] outline-none transition-colors focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]";

function itemTitle(item, index) {
  return item?.name || item?.title || item?.label || item?.caption || `#${index + 1}`;
}

export default function ContentFields({ value, onChange, path = "" }) {
  if (Array.isArray(value)) {
    return (
      <div className="grid gap-3">
        {value.map((item, index) => (
          <fieldset key={index} className="border border-[#EAD8C0] bg-[#FBF6EE] p-4">
            <legend className="px-1 text-[11px] font-semibold text-[#6B4A3F]">{itemTitle(item, index)}</legend>
            <ContentFields
              value={item}
              path={`${path}.${index}`}
              onChange={(next) => onChange(value.map((current, i) => (i === index ? next : current)))}
            />
          </fieldset>
        ))}
      </div>
    );
  }

  const entries = Object.entries(value).filter(([key]) => !HIDDEN_KEYS.has(key));
  const images = entries.filter(([key]) => IMAGE_KEYS.has(key));
  const others = entries.filter(([key]) => !IMAGE_KEYS.has(key));
  const update = (key, next) => onChange({ ...value, [key]: next });

  return (
    <div className="grid gap-4">
      {images.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {images.map(([key, current]) => (
            <ImageField key={key} label={LABELS[key] || key} value={current} onChange={(next) => update(key, next)} />
          ))}
        </div>
      )}

      {others.map(([key, current]) => {
        const id = `field${path}.${key}`;
        const label = LABELS[key] || key;

        if (current && typeof current === "object") {
          return (
            <div key={key} className="grid gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6B2F]">{label}</p>
              <ContentFields value={current} path={`${path}.${key}`} onChange={(next) => update(key, next)} />
            </div>
          );
        }

        return (
          <div key={key} className="grid gap-1.5">
            <label htmlFor={id} className="text-[12px] font-medium text-[#3E2723]/80">
              {label}
            </label>
            {typeof current === "number" ? (
              <input
                id={id}
                type="number"
                min={0}
                step={1000}
                inputMode="numeric"
                value={current}
                onChange={(event) => update(key, event.target.value === "" ? 0 : Number(event.target.value))}
                className={inputClass}
              />
            ) : LONG_KEYS.has(key) ? (
              <textarea
                id={id}
                rows={3}
                value={current}
                onChange={(event) => update(key, event.target.value)}
                className={`${inputClass} resize-y leading-relaxed`}
              />
            ) : (
              <input
                id={id}
                type={key.endsWith("Url") ? "url" : "text"}
                value={current}
                onChange={(event) => update(key, event.target.value)}
                className={inputClass}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

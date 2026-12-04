import { supabase } from "@/lib/supabase";

// Editable text keys shown on the website. Admin panel edits these; the site
// falls back to the current hardcoded copy until a value is saved.
export const TEXT_FIELDS = [
  { key: "values_heading", label: "Judul bagian utama", section: "Beranda", fallback: "Little Bakes, Lovely Moments" },
  {
    key: "values_items",
    label: "Tiga nilai (judul | teks, satu per baris)",
    section: "Beranda",
    fallback: [
      "Little Bakes | Hal-hal kecil dapat membawa kebahagiaan: menikmati sepotong kue di sela kesibukan atau saat bersantai.",
      "Made with Care | Perhatian pada rasa, tekstur, dan detail menjadikan setiap sajian terasa lebih istimewa.",
      "Lovely Moments | Berbagi kue dapat menjadi cara sederhana untuk menunjukkan perhatian dan menciptakan kenangan.",
    ].join("\n"),
    multiline: true,
  },
  {
    key: "signature_kicker",
    label: "Label kecil (The Heart of Rafline)",
    section: "Tentang Kami",
    fallback: "The Heart of Rafline",
  },
  {
    key: "signature_body",
    label: "Paragraf tentang kami",
    section: "Tentang Kami",
    fallback:
      "RAFLINE BAKERY menghadirkan pilihan Roll Cake dan brownies untuk menemani momen sehari-hari maupun perayaan kecil bersama orang-orang tersayang.\nKami percaya sebuah sajian yang sederhana dapat terasa istimewa ketika dibuat dengan perhatian pada rasa, tekstur, dan detail. Itulah karakter yang ingin kami hadirkan dalam setiap produk RAFLINE.\nHangat, penuh perhatian, dan dekat dengan momen kebersamaan.",
    multiline: true,
  },
  {
    key: "signature_footer",
    label: "Baris tanda tangan",
    section: "Tentang Kami",
    fallback: "RAFLINE BAKERY",
  },
  {
    key: "footer_about",
    label: "Deskripsi singkat footer",
    section: "Footer",
    fallback:
      "Roll cake dan fudgy brownies dengan bahan pilihan, untuk meja makan keluarga maupun hadiah istimewa.",
    multiline: true,
  },
  {
    key: "order_heading",
    label: "Judul bagian Cara Pesan",
    section: "Cara Pesan",
    fallback: "Pilih favoritmu, pesan dengan mudah.",
  },
  {
    key: "order_intro",
    label: "Penjelasan Cara Pesan",
    section: "Cara Pesan",
    fallback:
      "Isi pilihan di bawah. Total harga dihitung otomatis, lalu rangkuman pesanan dikirim melalui WhatsApp RAFLINE BAKERY.",
    multiline: true,
  },
];

export const IMAGE_SLOTS = [
  { slot: "logo", label: "Logo bulat (navbar & footer)", group: "Identitas" },
  { slot: "signature", label: "Foto tentang kami", group: "Identitas" },
  { slot: "coming_cake", label: "Coming soon — Cake", group: "Coming Soon" },
  { slot: "coming_bread", label: "Coming soon — Bread", group: "Coming Soon" },
];

const parseValues = (raw) =>
  String(raw || "")
    .split("\n")
    .map((line) => line.split("|", 2))
    .filter(([title]) => title && title.trim())
    .map(([title, copy]) => ({ title: title.trim(), copy: (copy || "").trim() }));

// Loads editable text; resolves each key to its fallback when missing.
export async function loadSiteText() {
  const { data, error } = await supabase.from("site_content").select("key, value");
  if (error) throw error;

  const map = {};
  (data || []).forEach((row) => {
    map[row.key] = row.value;
  });

  const result = {};
  TEXT_FIELDS.forEach((field) => {
    result[field.key] = map[field.key] ?? field.fallback;
  });
  return result;
}

export async function loadSiteImages() {
  const { data, error } = await supabase.from("site_images").select("slot, image_url");
  if (error) throw error;

  const map = {};
  (data || []).forEach((row) => {
    if (row.image_url) map[row.slot] = row.image_url;
  });
  return map;
}

export async function loadPromos(onlyActive = true) {
  let query = supabase
    .from("promos")
    .select("id, title, body, image_url, promo_date, active, created_at")
    .order("created_at", { ascending: false });

  if (onlyActive) query = query.eq("active", true);

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export const formatTanggalId = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

export { parseValues };

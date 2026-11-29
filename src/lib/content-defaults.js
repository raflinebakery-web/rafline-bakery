const MEDIA = "https://media.base44.com/images/public/6af31c32bc61160418bb31ad";

export const DEFAULT_CONTENT = {
  brand: {
    nameFirst: "RAFLINE",
    nameSecond: "BAKERY",
    whatsappNumber: "6281517473724",
    whatsappDisplay: "+62 815-1747-3724",
    whatsappGreeting: "Halo RAFLINE BAKERY, saya ingin bertanya dan memesan produknya.",
    instagramUrl: "https://www.instagram.com/raflinebakery/",
    instagramLabel: "@raflinebakery",
    tiktokUrl: "https://www.tiktok.com/@raflinebakery",
    tiktokLabel: "TikTok @raflinebakery",
  },
  images: {
    logo: `${MEDIA}/934130c71_Logo_bulat.jpg`,
    craft: `${MEDIA}/8505b9b93_generated_a13fd6cd.png`,
  },
  nav: {
    home: "Beranda",
    products: "Produk",
    order: "Cara Pesan",
  },
  values: {
    heading: "Little Bakes, Lovely Moments",
    items: [
      {
        title: "Little Bakes",
        copy: "Hal-hal kecil dapat membawa kebahagiaan: menikmati sepotong kue di sela kesibukan atau saat bersantai.",
      },
      {
        title: "Made with Care",
        copy: "Perhatian pada rasa, tekstur, dan detail menjadikan setiap sajian terasa lebih istimewa.",
      },
      {
        title: "Lovely Moments",
        copy: "Berbagi kue dapat menjadi cara sederhana untuk menunjukkan perhatian dan menciptakan kenangan.",
      },
    ],
  },
  signature: {
    kicker: "The Heart of Rafline",
    imageAlt: "Tangan memanggang menggulung sponge cake di atas kertas roti dengan taburan kakao",
    paragraphOne:
      "RAFLINE BAKERY menghadirkan pilihan Roll Cake dan brownies untuk menemani momen sehari-hari maupun perayaan kecil bersama orang-orang tersayang.",
    paragraphTwo:
      "Kami percaya sebuah sajian yang sederhana dapat terasa istimewa ketika dibuat dengan perhatian pada rasa, tekstur, dan detail. Itulah karakter yang ingin kami hadirkan dalam setiap produk RAFLINE.",
    quote: "Hangat, penuh perhatian, dan dekat dengan momen kebersamaan.",
    signoff: "RAFLINE BAKERY",
  },
  products: {
    kicker: "Katalog Produk",
    ctaLabel: "Pilih untuk dipesan",
    items: [
      {
        id: "choco-crunchy-roll",
        type: "roll",
        name: "Choco Crunchy Roll Cake",
        kicker: "Chocolate Favorite",
        description:
          "Roll cake cokelat lembut dengan isian crunchy, tersedia dengan topping cokelat sesuai filling atau tanpa topping.",
        variants: [
          { id: "tanpa-topping", label: "Tanpa topping", price: 100000 },
          { id: "dengan-topping", label: "Dengan topping", price: 125000 },
        ],
        photos: [
          { slot: "choco-tanpa-topping", caption: "Tanpa topping", image: "" },
          { slot: "choco-dengan-topping", caption: "Dengan topping", image: "" },
        ],
      },
      {
        id: "cheese-roll",
        type: "roll",
        name: "Cheese Roll Cake",
        kicker: "Soft & Savory",
        description:
          "Roll cake dengan isian butter cream lembut dan taburan keju, tersedia dengan topping keju sesuai filling atau tanpa topping.",
        variants: [
          { id: "tanpa-topping", label: "Tanpa topping", price: 110000 },
          { id: "dengan-topping", label: "Dengan topping", price: 135000 },
        ],
        photos: [
          { slot: "cheese-tanpa-topping", caption: "Tanpa topping", image: "" },
          { slot: "cheese-dengan-topping", caption: "Dengan topping", image: "" },
        ],
      },
      {
        id: "brownies",
        type: "brownies",
        name: "Brownies",
        kicker: "Fudgy & Chocolatey",
        description:
          "Brownies cokelat dengan tekstur fudgy dengan topping choco chips. Brownies tersedia dalam 2 ukuran.",
        variants: [
          { id: "10x20", label: "Ukuran 10 × 20 cm", price: 80000 },
          { id: "20x20", label: "Ukuran 20 × 20 cm", price: 150000 },
        ],
        photos: [
          { slot: "brownies-10x20", caption: "10 × 20 cm", image: "" },
          { slot: "brownies-20x20", caption: "20 × 20 cm", image: "" },
        ],
      },
    ],
  },
  sliced: {
    image: "",
    caption: "Dipotong 10 pcs",
    kicker: "Pilihan penyajian",
    title: "Roll utuh, atau dipotong rapi menjadi 10 pcs",
    copy: "Setiap roll cake bisa dipesan dalam bentuk utuh maupun sudah dipotong, sehingga lebih mudah disajikan saat dikirim sebagai hadiah atau untuk dinikmati bersama.",
    feeLabel: "Potong 10 pcs & kemasan individual",
    fee: 5000,
  },
  order: {
    kicker: "Cara Pesan",
    title: "Pilih favoritmu, pesan dengan mudah.",
    intro:
      "Isi pilihan di bawah. Total harga dihitung otomatis, lalu rangkuman pesanan dikirim melalui WhatsApp RAFLINE BAKERY.",
    buttonLabel: "Pesan via WhatsApp",
    disclaimer: "Harga belum termasuk ongkos kirim. Ketersediaan dan jadwal dikonfirmasi oleh tim RAFLINE.",
    stepsTitle: "Langkah berikutnya",
    steps: [
      { title: "Pilih produk", copy: "Tentukan varian, ukuran, penyajian, dan jumlah." },
      { title: "Cek estimasi", copy: "Total harga dihitung otomatis, belum termasuk ongkos kirim." },
      { title: "Konfirmasi", copy: "Kami akan mengonfirmasi ketersediaan, ongkos kirim, dan jadwal." },
    ],
    contactLabel: "WhatsApp pemesanan",
    contactNote: "Pesanan belum otomatis dibayar atau dikonfirmasi sampai tim RAFLINE membalas pesan Anda.",
  },
  footer: {
    description:
      "Roll cake dan fudgy brownies dengan bahan pilihan, untuk meja makan keluarga maupun hadiah istimewa.",
    exploreLabel: "Jelajahi",
    connectLabel: "Terhubung",
    copyright: "RAFLINE BAKERY",
  },
};

const IMAGE_KEYS = new Set(["image", "logo", "craft"]);
const URL_KEYS = new Set(["instagramUrl", "tiktokUrl"]);
const MAX_TEXT = 2000;

function sanitizeString(key, base, input) {
  if (typeof input !== "string") return base;
  const value = input.slice(0, MAX_TEXT);
  if (IMAGE_KEYS.has(key)) {
    if (value === "") return "";
    return /^(https:\/\/|\/api\/image\?p=uploads%2F)/.test(value) ? value : base;
  }
  if (URL_KEYS.has(key)) return /^https:\/\//.test(value) ? value : base;
  return value;
}

/**
 * Lays saved content over the defaults. Only keys and array slots that exist in
 * the defaults survive, so stored data can never change the site's structure.
 */
export function mergeContent(base, input, key = "") {
  if (Array.isArray(base)) {
    return base.map((item, index) => mergeContent(item, Array.isArray(input) ? input[index] : undefined, key));
  }
  if (base && typeof base === "object") {
    const source = input && typeof input === "object" && !Array.isArray(input) ? input : {};
    const out = {};
    for (const childKey of Object.keys(base)) {
      out[childKey] = mergeContent(base[childKey], source[childKey], childKey);
    }
    return out;
  }
  if (typeof base === "number") {
    if (input === undefined || input === null || input === "") return base;
    const number = Number(input);
    return Number.isFinite(number) && number >= 0 ? Math.round(number) : base;
  }
  if (typeof base === "string") {
    if (key === "id" || key === "type" || key === "slot") return base;
    return sanitizeString(key, base, input);
  }
  return base;
}

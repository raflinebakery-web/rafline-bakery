export const BRAND = {
  name: "RAFLINE BAKERY",
  tagline: "Little Bakes, Lovely Moments",
  instagram: "https://www.instagram.com/raflinebakery/",
  tiktok: "https://www.tiktok.com/@raflinebakery",
  whatsappNumber: "6281517473724",
};

export const waLink = (message = "Halo RAFLINE BAKERY, saya ingin bertanya dan memesan produknya.") =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const SLICING_FEE = 5000;

export const formatRupiah = (value) => `Rp ${Number(value || 0).toLocaleString("id-ID")}`;

export const formatTanggal = (date) =>
  date ? date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";

export const IMAGES = {
  logo: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/934130c71_Logo_bulat.jpg",
  heroChoco: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/883bc26fd_generated_fc5fdbd0.png",
  heroBrownie: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/e35bebbd5_generated_590a2216.png",
  heroCheese: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/9f9869c3f_generated_7cd236bd.png",
  chocoRoll: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/3bf376615_generated_3cd99554.png",
  cheeseRoll: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/5eecf0f31_generated_83bca75c.png",
  brownies: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/c1ee5db5b_generated_a1e6dd3c.png",
  craft: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/8505b9b93_generated_a13fd6cd.png",
  comingCake: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/9bd554cfc_generated_ea897b65.png",
  comingBread: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/a51ed27a4_generated_b333aec7.png",
};

export const PRODUCTS = [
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
      { slot: "choco-tanpa-topping", caption: "Tanpa topping" },
      { slot: "choco-dengan-topping", caption: "Dengan topping" },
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
      { slot: "cheese-tanpa-topping", caption: "Tanpa topping" },
      { slot: "cheese-dengan-topping", caption: "Dengan topping" },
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
      { slot: "brownies-10x20", caption: "10 × 20 cm" },
      { slot: "brownies-20x20", caption: "20 × 20 cm" },
    ],
  },
];

export const UPCOMING = [
  {
    id: "cake",
    title: "Cake",
    copy: "Lini cake untuk perayaan: ulang tahun, syukuran, dan momen bersama keluarga.",
    image: IMAGES.comingCake,
    imageAlt: "Ilustrasi cake berlapis dengan aksen emas di atas cake stand",
  },
  {
    id: "bread",
    title: "Bread",
    copy: "Roti dengan fermentasi yang sabar, tekstur lembut dan aroma yang hangat.",
    image: IMAGES.comingBread,
    imageAlt: "Roti artisan dengan kerak keemasan di atas meja kayu",
  },
];

export const NAV_LINKS = [
  { label: "Beranda", href: "/#top" },
  { label: "Produk", href: "/#produk" },
  { label: "Cara Pesan", href: "/#pesan" },
  { label: "Promo & News", href: "/promo" },
];
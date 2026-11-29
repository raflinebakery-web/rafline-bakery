export const waLink = (number, message) =>
  `https://wa.me/${String(number).replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const formatRupiah = (value) => `Rp ${Number(value || 0).toLocaleString("id-ID")}`;

export const formatTanggal = (date) =>
  date ? date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";

export const navLinks = (nav) => [
  { label: nav.home, href: "#top" },
  { label: nav.products, href: "#produk" },
  { label: nav.order, href: "#pesan" },
];

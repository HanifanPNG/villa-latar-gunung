export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Villa Latar Gunung",
  locationShort: "Baturraden, Banyumas",
  tagline: "Villa keluarga yang disewakan satu rumah penuh di Baturraden.",
  address: "Jl. Raya Desa Kemutug Lor, Dusun II, Kec. Baturraden, Banyumas",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "",
  whatsappDefaultMessage:
    "Halo admin Villa Latar Gunung, saya ingin menanyakan ketersediaan dan harga sewa.",
  instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Galeri", href: "#galeri" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Harga", href: "#harga" },
  { label: "Booking", href: "#booking" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "FAQ", href: "#faq" },
];

export function getWhatsAppUrl(
  message: string = SITE_CONFIG.whatsappDefaultMessage
): string | null {
  const normalized = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  if (!normalized) {
    return null;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

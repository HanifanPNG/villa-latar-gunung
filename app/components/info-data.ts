export interface FacilityItem {
  id: string;
  name: string;
  icon:
    | "pool"
    | "kids-pool"
    | "karaoke"
    | "kitchen"
    | "bbq"
    | "wifi"
    | "tv"
    | "parking"
    | "security"
    | "breakfast";
}

export interface RoomInfoItem {
  id: string;
  name: string;
  bedType: string;
  facilities: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  stayMonth: string;
  content: string;
}

export interface NearbyPlaceItem {
  id: string;
  name: string;
  distanceLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  statusLabel?: string;
}

export const LISTING_FACILITIES: readonly FacilityItem[] = [
  { id: "pool", name: "Kolam Renang", icon: "pool" },
  { id: "kids-pool", name: "Kolam Anak", icon: "kids-pool" },
  { id: "karaoke", name: "Karaoke", icon: "karaoke" },
  { id: "kitchen", name: "Dapur", icon: "kitchen" },
  { id: "bbq", name: "Area BBQ", icon: "bbq" },
  { id: "wifi", name: "WiFi", icon: "wifi" },
  { id: "tv", name: "Smart TV", icon: "tv" },
  { id: "parking", name: "Parkir", icon: "parking" },
  { id: "security", name: "Keamanan 24 Jam", icon: "security" },
  { id: "breakfast", name: "Sarapan", icon: "breakfast" },
];

export const ROOM_SUMMARY = {
  bedroomCount: "6 kamar tidur (data listing, perlu dikonfirmasi)",
  bathroomCount: "6 kamar mandi (data listing, perlu dikonfirmasi)",
  maxCapacity: "Menunggu konfirmasi pemilik",
  extraGuestFee: "Menunggu konfirmasi pemilik",
} as const;

export const ROOM_INFO_LIST: readonly RoomInfoItem[] = Array.from(
  { length: 6 },
  (_, index) => ({
    id: `kamar-${index + 1}`,
    name: `Kamar Tidur ${index + 1}`,
    bedType: "Menunggu konfirmasi pemilik",
    facilities: "Foto dan fasilitas kamar menunggu konfirmasi pemilik",
  })
);

/**
 * Only real reviews with explicit guest/owner permission may be added here.
 * Leave empty until approved reviews are available.
 */
export const APPROVED_REVIEWS: readonly ReviewItem[] = [];

export const NEARBY_PLACES: readonly NearbyPlaceItem[] = [
  {
    id: "lokawisata-baturraden",
    name: "Lokawisata Baturraden",
    distanceLabel: "Jarak tempuh menunggu konfirmasi pemilik",
  },
  {
    id: "kebun-raya-baturraden",
    name: "Kebun Raya Baturraden",
    distanceLabel: "Jarak tempuh menunggu konfirmasi pemilik",
  },
];

export const CHECK_IN_OUT_POLICY = {
  checkIn: "14.00 WIB (perlu dikonfirmasi)",
  checkOut: "12.00 WIB (perlu dikonfirmasi)",
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "checkin-checkout",
    question: "Jam berapa waktu check-in dan check-out?",
    answer:
      "Berdasarkan draf awal, waktu check-in pukul 14.00 WIB dan check-out pukul 12.00 WIB. Jadwal pasti masih menunggu konfirmasi pemilik villa.",
    statusLabel: "Perlu dikonfirmasi",
  },
  {
    id: "whole-house-capacity",
    question: "Apakah sewa berlaku untuk satu rumah penuh dan berapa batas tamunya?",
    answer:
      "Ya, Villa Latar Gunung disewakan satu rumah penuh (privat), bukan per kamar. Kapasitas maksimal tamu serta biaya tambahan jika ada tamu ekstra masih menunggu konfirmasi pemilik.",
    statusLabel: "Menunggu konfirmasi",
  },
  {
    id: "dp-payment",
    question: "Bagaimana ketentuan DP, batas waktu bayar, dan pelunasan?",
    answer:
      "Tanggal baru dianggap pasti setelah dikonfirmasi admin dan DP dibayar. Besaran DP, batas waktu pembayaran DP, serta jadwal pelunasan masih menunggu konfirmasi resmi dari pemilik.",
    statusLabel: "Menunggu konfirmasi",
  },
  {
    id: "cancellation-reschedule",
    question: "Bagaimana kebijakan pembatalan atau ganti jadwal?",
    answer:
      "Aturan pembatalan dan pengajuan perubahan jadwal menginap (reschedule) akan disesuaikan dengan kebijakan resmi pemilik setelah dikonfirmasi.",
    statusLabel: "Menunggu konfirmasi",
  },
  {
    id: "damage-deposit",
    question: "Apakah ada deposit kerusakan saat menginap?",
    answer:
      "Ketentuan mengenai ada atau tidaknya deposit jaminan kerusakan serta mekanisme pengembaliannya masih menunggu konfirmasi pemilik.",
    statusLabel: "Menunggu konfirmasi",
  },
  {
    id: "house-rules",
    question:
      "Bagaimana aturan hewan peliharaan, merokok, jam karaoke, dan bawaan makanan?",
    answer:
      "Detail aturan menginap terkait hewan peliharaan, area merokok, batas jam penggunaan karaoke, serta ketentuan makanan/minuman yang dibawa tamu masih menunggu konfirmasi pemilik.",
    statusLabel: "Menunggu konfirmasi",
  },
];

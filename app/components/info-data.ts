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

export interface FacilityHighlight {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export interface RoomInfoItem {
  id: string;
  name: string;
  bedType: string;
  facilities: string;
  imageSrc: string;
  imageAlt: string;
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

export const FACILITY_HIGHLIGHTS: readonly FacilityHighlight[] = [
  {
    id: "pool",
    title: "Kolam Renang & Taman",
    imageSrc: "/images/panorama.jpg",
    imageAlt:
      "Kolam renang persegi panjang di halaman rumput hijau yang dikelilingi tanaman tropis dan teras duduk",
  },
  {
    id: "kitchen",
    title: "Dapur & Meja Bar",
    imageSrc: "/images/dapur.jpg",
    imageAlt:
      "Dapur berlemari kayu dengan kompor tanam, kulkas, wastafel, dan kursi bar rotan",
  },
  {
    id: "living",
    title: "Ruang Keluarga",
    imageSrc: "/images/fas-keluarga.jpg",
    imageAlt:
      "Ruang keluarga bernuansa hangat dengan sofa krem, meja bundar batu alam, dan pencahayaan plafon",
  },
  {
    id: "parking",
    title: "Area Parkir",
    imageSrc: "/images/fas-parkir.jpg",
    imageAlt:
      "Area parkir kendaraan di halaman berpaving dengan pepohonan palem dan bangunan beratap genteng",
  },
];

export const ROOM_SUMMARY = {
  bedroomCount: "6 kamar tidur (data listing, perlu dikonfirmasi)",
  bathroomCount: "6 kamar mandi (data listing, perlu dikonfirmasi)",
  maxCapacity: "Menunggu konfirmasi pemilik",
  extraGuestFee: "Menunggu konfirmasi pemilik",
} as const;

const ROOM_ASSET_PRESETS: readonly { imageSrc: string; imageAlt: string }[] = [
  {
    imageSrc: "/images/kamar.jpg",
    imageAlt:
      "Kamar tidur luas dengan dua tempat tidur berkelambu putih, kipas angin plafon, dan meja rias",
  },
  {
    imageSrc: "/images/kamar-2.jpg",
    imageAlt:
      "Kamar tidur berlantai kayu dengan ranjang kayu, lampu meja, dan jendela kisi-kisi menghadap taman hijau",
  },
  {
    imageSrc: "/images/fas-kamar.jpg",
    imageAlt:
      "Sudut kamar tidur bernuansa terang dengan jendela kaca besar berkisi kayu dan cahaya alami",
  },
  {
    imageSrc: "/images/kamar-mandi.jpg",
    imageAlt:
      "Bak mandi putih berdiri bebas di dek kayu dengan pancuran genggam dan pemandangan terbuka",
  },
  {
    imageSrc: "/images/ruang-tamu.jpg",
    imageAlt:
      "Ruang santai berlantai kayu dengan meja kayu utuh, sofa daybed, dan jendela lebar menghadap pepohonan",
  },
  {
    imageSrc: "/images/teras.jpg",
    imageAlt:
      "Teras kayu dengan dua kursi rotan dan meja bundar kecil di tepi kolam yang dikelilingi tanaman tropis",
  },
];

export const ROOM_INFO_LIST: readonly RoomInfoItem[] = Array.from(
  { length: 6 },
  (_, index) => ({
    id: `kamar-${index + 1}`,
    name: `Kamar Tidur ${index + 1}`,
    bedType: "Menunggu konfirmasi pemilik",
    facilities: "Foto dan fasilitas kamar menunggu konfirmasi pemilik",
    imageSrc: ROOM_ASSET_PRESETS[index].imageSrc,
    imageAlt: ROOM_ASSET_PRESETS[index].imageAlt,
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

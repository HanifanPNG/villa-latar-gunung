export type GalleryCategoryId =
  | "semua"
  | "kamar"
  | "kamar-mandi"
  | "kolam"
  | "dapur"
  | "ruang-bersama"
  | "area-bbq"
  | "pemandangan";

export type GalleryPhotoCategory = Exclude<GalleryCategoryId, "semua">;

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  category: GalleryPhotoCategory;
  categoryLabel: string;
  title: string;
  alt: string;
}

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  { id: "semua", label: "Semua" },
  { id: "kamar", label: "Kamar" },
  { id: "kamar-mandi", label: "Kamar Mandi" },
  { id: "kolam", label: "Kolam" },
  { id: "dapur", label: "Dapur" },
  { id: "ruang-bersama", label: "Ruang Bersama" },
  { id: "area-bbq", label: "Area BBQ" },
  { id: "pemandangan", label: "Pemandangan" },
] as const;

// Ordered so the first 8 items cover all 7 gallery groups from the PRD.
export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "kolam-utama",
    src: "/images/hero-1.jpg",
    width: 1600,
    height: 1067,
    category: "kolam",
    categoryLabel: "Kolam",
    title: "Kolam Renang Utama",
    alt: "Kolam renang infinity dengan dek kayu, payung taman, kursi santai, dan pemandangan perbukitan hijau saat matahari terbenam",
  },
  {
    id: "pemandangan-perbukitan",
    src: "/images/sawah.jpg",
    width: 1200,
    height: 900,
    category: "pemandangan",
    categoryLabel: "Pemandangan",
    title: "Pemandangan Perbukitan Hijau",
    alt: "Hamparan terasering hijau dan pepohonan tropis di kawasan perbukitan sekitar penginapan",
  },
  {
    id: "kamar-utama",
    src: "/images/kamar.jpg",
    width: 1200,
    height: 800,
    category: "kamar",
    categoryLabel: "Kamar",
    title: "Kamar Tidur Utama",
    alt: "Kamar tidur luas dengan dua tempat tidur berkelambu putih, kipas angin plafon, meja rias, dan akses ke kamar mandi",
  },
  {
    id: "ruang-keluarga",
    src: "/images/fas-keluarga.jpg",
    width: 1200,
    height: 675,
    category: "ruang-bersama",
    categoryLabel: "Ruang Bersama",
    title: "Ruang Keluarga",
    alt: "Ruang keluarga bernuansa hangat dengan sofa krem, meja bundar batu alam, dan pencahayaan plafon",
  },
  {
    id: "dapur-bar",
    src: "/images/dapur.jpg",
    width: 900,
    height: 1200,
    category: "dapur",
    categoryLabel: "Dapur",
    title: "Dapur & Meja Bar",
    alt: "Dapur berlemari kayu dengan kompor tanam, kulkas, wastafel, dan kursi bar rotan",
  },
  {
    id: "area-bbq-teras",
    src: "/images/teras.jpg",
    width: 900,
    height: 1350,
    category: "area-bbq",
    categoryLabel: "Area BBQ",
    title: "Teras Santai Tepi Kolam",
    alt: "Teras kayu dengan dua kursi rotan dan meja bundar kecil di tepi kolam yang dikelilingi tanaman tropis",
  },
  {
    id: "kamar-mandi-terbuka",
    src: "/images/kamar-mandi.jpg",
    width: 1200,
    height: 800,
    category: "kamar-mandi",
    categoryLabel: "Kamar Mandi",
    title: "Kamar Mandi Semi-Terbuka",
    alt: "Bak mandi putih berdiri bebas di dek kayu dengan pancuran genggam dan pemandangan terbuka ke area hijau",
  },
  {
    id: "kolam-gazebo",
    src: "/images/kolam.jpg",
    width: 900,
    height: 1200,
    category: "kolam",
    categoryLabel: "Kolam",
    title: "Tepi Kolam & Gazebo",
    alt: "Kolam renang berair jernih dengan dek kayu, deretan kursi santai berpayung, dan gazebo beratap sirap",
  },
  {
    id: "kolam-taman",
    src: "/images/panorama.jpg",
    width: 1600,
    height: 1067,
    category: "kolam",
    categoryLabel: "Kolam",
    title: "Kolam Privat & Taman",
    alt: "Kolam renang persegi panjang di halaman rumput hijau yang dikelilingi tanaman tropis dan teras duduk",
  },
  {
    id: "kolam-senja",
    src: "/images/hero-3.jpg",
    width: 1600,
    height: 1067,
    category: "area-bbq",
    categoryLabel: "Area BBQ",
    title: "Gazebo & Kolam Senja",
    alt: "Gazebo kayu dengan sofa santai di samping kolam renang berdinding pagar bambu saat langit senja",
  },
  {
    id: "kamar-taman",
    src: "/images/kamar-2.jpg",
    width: 1200,
    height: 800,
    category: "kamar",
    categoryLabel: "Kamar",
    title: "Kamar Tidur Jendela Taman",
    alt: "Kamar tidur berlantai kayu dengan ranjang kayu, lampu meja, dan jendela kisi-kisi menghadap taman hijau",
  },
  {
    id: "kamar-cahaya",
    src: "/images/fas-kamar.jpg",
    width: 900,
    height: 1350,
    category: "kamar",
    categoryLabel: "Kamar",
    title: "Sudut Kamar Cahaya Alami",
    alt: "Sudut kamar tidur bernuansa terang dengan jendela kaca besar berkisi kayu yang meneruskan cahaya matahari",
  },
  {
    id: "dapur-panjang",
    src: "/images/fas-dapur.jpg",
    width: 900,
    height: 1350,
    category: "dapur",
    categoryLabel: "Dapur",
    title: "Dapur & Meja Makan Panjang",
    alt: "Dapur luas dengan meja island panjang, lima kursi bar kayu, dan tiga lampu gantung rotan",
  },
  {
    id: "ruang-santai-terbuka",
    src: "/images/ruang-tamu.jpg",
    width: 1200,
    height: 800,
    category: "ruang-bersama",
    categoryLabel: "Ruang Bersama",
    title: "Ruang Santai Semi-Terbuka",
    alt: "Ruang santai berlantai kayu dengan meja kayu utuh, sofa daybed, dan jendela lebar menghadap pepohonan hijau",
  },
  {
    id: "pemandangan-taman",
    src: "/images/taman.jpg",
    width: 900,
    height: 1200,
    category: "pemandangan",
    categoryLabel: "Pemandangan",
    title: "Jalur Taman Tropis",
    alt: "Jalan setapak batu alam yang dikelilingi tanaman tropis hijau di area taman",
  },
] as const;

export const MAX_GRID_PHOTOS = 8;

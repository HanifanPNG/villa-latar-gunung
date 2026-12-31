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
  isPlaceholder: true;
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
    id: "kolam-1",
    src: "/images/gallery/kolam-1.webp",
    width: 960,
    height: 720,
    category: "kolam",
    categoryLabel: "Kolam",
    title: "Kolam Renang",
    alt: "Foto placeholder area kolam renang Villa Latar Gunung di Baturraden",
    isPlaceholder: true,
  },
  {
    id: "pemandangan-1",
    src: "/images/gallery/pemandangan-1.webp",
    width: 960,
    height: 720,
    category: "pemandangan",
    categoryLabel: "Pemandangan",
    title: "Pemandangan Pegunungan",
    alt: "Foto placeholder pemandangan pegunungan dari area Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "kamar-1",
    src: "/images/gallery/kamar-1.webp",
    width: 960,
    height: 720,
    category: "kamar",
    categoryLabel: "Kamar",
    title: "Kamar Tidur 1",
    alt: "Foto placeholder kamar tidur pertama di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "ruang-bersama-1",
    src: "/images/gallery/ruang-bersama-1.webp",
    width: 960,
    height: 720,
    category: "ruang-bersama",
    categoryLabel: "Ruang Bersama",
    title: "Ruang Bersama",
    alt: "Foto placeholder ruang bersama untuk keluarga atau rombongan di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "dapur-1",
    src: "/images/gallery/dapur-1.webp",
    width: 960,
    height: 720,
    category: "dapur",
    categoryLabel: "Dapur",
    title: "Area Dapur",
    alt: "Foto placeholder area dapur di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "area-bbq-1",
    src: "/images/gallery/area-bbq-1.webp",
    width: 960,
    height: 720,
    category: "area-bbq",
    categoryLabel: "Area BBQ",
    title: "Area BBQ",
    alt: "Foto placeholder area BBQ di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "kamar-mandi-1",
    src: "/images/gallery/kamar-mandi-1.webp",
    width: 960,
    height: 720,
    category: "kamar-mandi",
    categoryLabel: "Kamar Mandi",
    title: "Kamar Mandi 1",
    alt: "Foto placeholder kamar mandi pertama di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "kolam-2",
    src: "/images/gallery/kolam-2.webp",
    width: 960,
    height: 720,
    category: "kolam",
    categoryLabel: "Kolam",
    title: "Tepi Kolam",
    alt: "Foto placeholder area tepi kolam di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "kamar-2",
    src: "/images/gallery/kamar-2.webp",
    width: 960,
    height: 720,
    category: "kamar",
    categoryLabel: "Kamar",
    title: "Kamar Tidur 2",
    alt: "Foto placeholder kamar tidur kedua di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "kamar-mandi-2",
    src: "/images/gallery/kamar-mandi-2.webp",
    width: 960,
    height: 720,
    category: "kamar-mandi",
    categoryLabel: "Kamar Mandi",
    title: "Kamar Mandi 2",
    alt: "Foto placeholder kamar mandi kedua di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "dapur-2",
    src: "/images/gallery/dapur-2.webp",
    width: 960,
    height: 720,
    category: "dapur",
    categoryLabel: "Dapur",
    title: "Peralatan & Meja Makan",
    alt: "Foto placeholder area meja makan dan dapur di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "ruang-bersama-2",
    src: "/images/gallery/ruang-bersama-2.webp",
    width: 960,
    height: 720,
    category: "ruang-bersama",
    categoryLabel: "Ruang Bersama",
    title: "Sudut Ruang Keluarga",
    alt: "Foto placeholder sudut ruang keluarga di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "area-bbq-2",
    src: "/images/gallery/area-bbq-2.webp",
    width: 960,
    height: 720,
    category: "area-bbq",
    categoryLabel: "Area BBQ",
    title: "Teras Area BBQ",
    alt: "Foto placeholder teras area BBQ di Villa Latar Gunung",
    isPlaceholder: true,
  },
  {
    id: "pemandangan-2",
    src: "/images/gallery/pemandangan-2.webp",
    width: 960,
    height: 720,
    category: "pemandangan",
    categoryLabel: "Pemandangan",
    title: "Pemandangan Sekitar Villa",
    alt: "Foto placeholder pemandangan sekitar Villa Latar Gunung di Baturraden",
    isPlaceholder: true,
  },
] as const;

export const MAX_GRID_PHOTOS = 8;

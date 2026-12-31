import { hitungHarga, type NightlyRates } from "@/lib/price";
import type { BookingEvent } from "@/lib/types";

/**
 * Data contoh sementara untuk presentasi tarif dan promo.
 * Nominal resmi masih menunggu konfirmasi pemilik villa.
 */
export const EXAMPLE_NIGHTLY_RATES: NightlyRates = {
  weekday: 1_500_000,
  weekend: 1_850_000,
};

export const EXAMPLE_PROMO = {
  badgeLabel: "Contoh Promo",
  title: "Contoh Promo Menginap",
  discountPercent: 15,
  description:
    "Potongan persentase per malam pada tanggal promo yang berlaku. Jika ada lebih dari satu promo pada malam yang sama, diskon terbesar yang diterapkan.",
} as const;

const EXAMPLE_PROMO_EVENTS: BookingEvent[] = [
  {
    start: "2027-01-07",
    end: "2027-01-07",
    status: "promo",
    discount: EXAMPLE_PROMO.discountPercent,
  },
];

export const EXAMPLE_STAY_TOTAL_NORMAL = hitungHarga(
  "2027-01-07",
  "2027-01-08",
  [],
  EXAMPLE_NIGHTLY_RATES
);

export const EXAMPLE_STAY_TOTAL_PROMO = hitungHarga(
  "2027-01-07",
  "2027-01-08",
  EXAMPLE_PROMO_EVENTS,
  EXAMPLE_NIGHTLY_RATES
);

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return currencyFormatter.format(amount);
}

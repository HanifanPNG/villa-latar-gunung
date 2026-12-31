import type { NightlyRates } from "@/lib/price";

/**
 * Data contoh sementara untuk presentasi tarif.
 * Nominal resmi masih menunggu konfirmasi pemilik villa.
 */
export const EXAMPLE_NIGHTLY_RATES: NightlyRates = {
  weekday: 1_500_000,
  weekend: 1_850_000,
};

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return currencyFormatter.format(amount);
}

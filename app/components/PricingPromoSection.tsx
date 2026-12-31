"use client";

import { hitungHarga } from "../../lib/price";
import { getWhatsAppUrl } from "../site-config";
import { useBookingData } from "./BookingDataProvider";
import {
  addDays,
  findNearestPromo,
  formatDisplayDate,
} from "./booking-utils";
import {
  EXAMPLE_NIGHTLY_RATES,
  formatRupiah,
} from "./pricing-placeholder";
import { useTodayJakarta } from "./use-today";

const RATE_TIERS = [
  {
    id: "weekday",
    label: "Hari Biasa (Senin – Jumat)",
    price: EXAMPLE_NIGHTLY_RATES.weekday,
    note: "Berlaku untuk malam Senin hingga Jumat di luar tanggal promo atau akhir pekan.",
  },
  {
    id: "weekend",
    label: "Akhir Pekan (Sabtu – Minggu)",
    price: EXAMPLE_NIGHTLY_RATES.weekend,
    note: "Berlaku untuk malam Sabtu dan Minggu. Sewa mencakup satu rumah penuh.",
  },
] as const;

export function PricingPromoSection() {
  const { status, events } = useBookingData();
  const today = useTodayJakarta();
  const whatsappUrl = getWhatsAppUrl();

  const promo =
    status === "ready" && today ? findNearestPromo(today, events) : null;

  let promoExample: { normalTotal: number; promoTotal: number } | null = null;
  if (promo) {
    try {
      const nextDay = addDays(promo.date, 1);
      promoExample = {
        normalTotal: hitungHarga(
          promo.date,
          nextDay,
          [],
          EXAMPLE_NIGHTLY_RATES,
        ),
        promoTotal: hitungHarga(
          promo.date,
          nextDay,
          [...events],
          EXAMPLE_NIGHTLY_RATES,
        ),
      };
    } catch {
      promoExample = null;
    }
  }

  return (
    <section
      id="harga"
      aria-labelledby="harga-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Tarif &amp; Penawaran
          </p>
          <h2
            id="harga-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Harga Sewa &amp; Promo
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Sewa berlaku untuk satu rumah penuh per malam. Hari check-out tidak
            dihitung sebagai malam menginap.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Menunggu Konfirmasi Pemilik
        </span>
      </div>

      <div
        role="note"
        aria-label="Catatan data contoh tarif"
        className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF8F5] px-4 py-3.5 text-sm text-stone-700"
      >
        <span className="font-semibold text-stone-900">Catatan:</span> Nominal
        tarif yang ditampilkan di bawah ini adalah{" "}
        <span className="font-semibold text-stone-900">
          contoh simulasi sementara
        </span>{" "}
        sambil menunggu konfirmasi nominal resmi dari pemilik villa. Data promo
        diambil dari kalender villa.
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {RATE_TIERS.map((tier) => (
          <article
            key={tier.id}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-stone-900">
                  {tier.label}
                </h3>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-stone-600 ring-1 ring-stone-200">
                  Contoh
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  {formatRupiah(tier.price)}
                </span>
                <span className="text-sm text-stone-600">
                  / malam (1 rumah)
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              {tier.note}
            </p>
          </article>
        ))}
      </div>

      {status === "ready" && promo && promoExample ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-900 px-3 py-1 text-xs font-semibold text-white">
                  Promo &middot; Diskon {promo.discount}%
                </span>
                <h3 className="text-lg font-semibold text-amber-950">
                  Promo Menginap
                </h3>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-amber-950/85">
                Promo berlaku pada malam yang ditandai di kalender. Jika ada
                lebih dari satu promo pada malam yang sama, diskon terbesar
                yang diterapkan.
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm">
              <p className="text-xs font-medium text-stone-500">
                1 malam promo &middot; {formatDisplayDate(promo.date)}
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="text-xs text-stone-500 line-through">
                  {formatRupiah(promoExample.normalTotal)}
                </span>
                <span className="text-lg font-bold text-emerald-900">
                  {formatRupiah(promoExample.promoTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : status === "ready" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
          <h3 className="text-base font-semibold text-emerald-950">
            Belum ada promo aktif
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-emerald-950/80">
            Tidak ada promo pada 30 hari ke depan. Harga normal berlaku untuk
            malam yang tersedia.
          </p>
        </div>
      ) : status === "error" ? (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6"
        >
          <h3 className="text-base font-semibold text-amber-950">
            Info promo belum dapat dimuat
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-amber-950/85">
            Status kalender sedang tidak tersedia. Harga yang ditampilkan
            adalah harga normal; silakan cek ketersediaan via WhatsApp.
          </p>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 sm:p-6">
          <p role="status" className="text-sm text-stone-600">
            Memuat info promo…
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-600">
          {status === "error"
            ? "Status ketersediaan sedang tidak tersedia. Cek langsung via WhatsApp."
            : "Pilih tanggal menginap untuk melihat status ketersediaan dan estimasi total."}
        </p>
        {status === "error" ? (
          <a
            href={whatsappUrl ?? "#booking"}
            target={whatsappUrl ? "_blank" : undefined}
            rel={whatsappUrl ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            Cek Ketersediaan via WhatsApp
          </a>
        ) : (
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            Cek Ketersediaan Tanggal
          </a>
        )}
      </div>
    </section>
  );
}

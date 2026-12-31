import { SITE_CONFIG } from "../site-config";
import {
  EXAMPLE_NIGHTLY_RATES,
  EXAMPLE_PROMO,
  formatRupiah,
} from "./pricing-placeholder";

const HERO_HIGHLIGHTS = [
  "Sewa satu rumah penuh (privat)",
  "Suasana sejuk lereng Baturraden",
  "Nyaman untuk keluarga & rombongan",
] as const;

export function HeroSection() {
  const discountedWeekday = Math.round(
    (EXAMPLE_NIGHTLY_RATES.weekday * (100 - EXAMPLE_PROMO.discountPercent)) /
      100
  );

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs"
    >
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-900 ring-1 ring-emerald-200">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              {SITE_CONFIG.locationShort}
            </span>

            <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
              {EXAMPLE_PROMO.badgeLabel} &middot; Diskon Contoh{" "}
              {EXAMPLE_PROMO.discountPercent}%
            </span>
          </div>

          <div className="space-y-3">
            <h1
              id="hero-title"
              className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
            >
              {SITE_CONFIG.name}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {SITE_CONFIG.tagline} Nikmati privasi penuh untuk berkumpul
              bersama keluarga atau rombongan dengan udara sejuk dan pemandangan
              asri khas Baturraden.
            </p>
          </div>

          <ul
            aria-label="Keunggulan utama villa"
            className="grid gap-2.5 text-sm text-stone-700 sm:grid-cols-3"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl border border-stone-200/80 bg-[#FAF8F5] px-3.5 py-2.5"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href="#booking"
              className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Cek Ketersediaan
            </a>
            <a
              href="#harga"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Lihat Harga &amp; Promo
            </a>
          </div>
        </div>

        <aside
          aria-label="Ringkasan tarif contoh per malam"
          className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 sm:p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-4">
            <p className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
              Estimasi Tarif per Malam
            </p>
            <span className="rounded-full bg-stone-200/80 px-2.5 py-0.5 text-[11px] font-medium text-stone-700">
              Data Contoh
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-medium text-stone-500">
                Mulai dari (contoh hari biasa)
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  {formatRupiah(EXAMPLE_NIGHTLY_RATES.weekday)}
                </span>
                <span className="text-sm text-stone-600">/ malam</span>
              </div>
              <p className="mt-1 text-xs text-stone-600">
                Akhir pekan mulai{" "}
                <span className="font-semibold text-stone-800">
                  {formatRupiah(EXAMPLE_NIGHTLY_RATES.weekend)}
                </span>{" "}
                / malam
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-950">
                  {EXAMPLE_PROMO.title}
                </span>
                <span className="rounded-full bg-amber-900 px-2 py-0.5 text-xs font-semibold text-white">
                  -{EXAMPLE_PROMO.discountPercent}%
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-900">
                Contoh setelah diskon promo:{" "}
                <span className="font-semibold">
                  {formatRupiah(discountedWeekday)}
                </span>{" "}
                / malam pada tanggal promo aktif.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-stone-500">
              Nominal tarif dan ketentuan promo di atas adalah data contoh
              sementara dan masih menunggu konfirmasi resmi dari pemilik.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

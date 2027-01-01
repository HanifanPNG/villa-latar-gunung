import Image from "next/image";
import { SITE_CONFIG } from "../site-config";
import { NEARBY_PLACES } from "./info-data";

export function LocationSection() {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE_CONFIG.name}, ${SITE_CONFIG.address}`
  )}`;

  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Akses &amp; Sekitar
          </p>
          <h2
            id="lokasi-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Lokasi &amp; Petunjuk Arah
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Berada di kawasan Baturraden, Banyumas. Alamat lengkap dan titik
            peta presisi sedang menunggu konfirmasi pemilik.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Menunggu Konfirmasi Pemilik
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-dashed border-stone-300 bg-gradient-to-br from-[#FAF8F5] to-emerald-50/50 p-6 lg:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
            <Image
              src="/images/sawah.jpg"
              alt="Hamparan terasering hijau dan pepohonan tropis di kawasan perbukitan sekitar penginapan"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col items-center justify-center py-2 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-white shadow-xs">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
            </span>
            <p className="mt-4 text-base font-semibold text-stone-900">
              Placeholder Peta Google Maps
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-stone-600 sm:text-sm">
              Sematkan peta interaktif akan ditambahkan setelah titik koordinat
              resmi dikonfirmasi oleh pemilik villa.
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-stone-200/90 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-stone-600">
              Tautan menggunakan pencarian alamat draf di Google Maps.
            </p>
            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              <span>Buka petunjuk arah</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5">
            <h3 className="text-sm font-semibold tracking-wider text-stone-500 uppercase">
              Alamat (Perlu Dikonfirmasi)
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-stone-900">
              {SITE_CONFIG.address}
            </p>
          </div>

          <div className="flex-1 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5">
            <h3 className="text-sm font-semibold tracking-wider text-stone-500 uppercase">
              Wisata Terdekat
            </h3>
            <ul className="mt-3 space-y-3">
              {NEARBY_PLACES.map((place) => (
                <li
                  key={place.id}
                  className="rounded-xl border border-stone-200/80 bg-white px-4 py-3"
                >
                  <p className="text-sm font-semibold text-stone-900">
                    {place.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {place.distanceLabel}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

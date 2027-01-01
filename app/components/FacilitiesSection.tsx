import Image from "next/image";
import {
  FACILITY_HIGHLIGHTS,
  LISTING_FACILITIES,
  type FacilityItem,
} from "./info-data";

function FacilityIcon({ icon }: { icon: FacilityItem["icon"] }) {
  const props = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
  };

  switch (icon) {
    case "pool":
      return (
        <svg {...props}>
          <path d="M2 15c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
          <path d="M2 19c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
          <path d="M8 11V5a2 2 0 0 1 2-2h1" />
          <path d="M14 11V5a2 2 0 0 1 2-2h1" />
          <path d="M8 8h6" />
        </svg>
      );
    case "kids-pool":
      return (
        <svg {...props}>
          <circle cx="9" cy="7" r="2.2" />
          <path d="M5 13c1.2-1.5 2.5-2 4-2s2.8.5 4 2" />
          <path d="M3 17c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
        </svg>
      );
    case "karaoke":
      return (
        <svg {...props}>
          <path d="m12 3 4 4-7 7-4-4 7-7Z" />
          <path d="m15 6 3 3" />
          <path d="M5 14 3 16l5 5 2-2" />
        </svg>
      );
    case "kitchen":
      return (
        <svg {...props}>
          <path d="M4 3v7a3 3 0 0 0 6 0V3" />
          <path d="M7 3v18" />
          <path d="M16 3v18" />
          <path d="M16 3c2.2 0 4 2 4 5s-1.8 5-4 5" />
        </svg>
      );
    case "bbq":
      return (
        <svg {...props}>
          <path d="M4 11h16a8 8 0 0 1-16 0Z" />
          <path d="M8 18 6 21" />
          <path d="M16 18 18 21" />
          <path d="M9 5c0 1.2 1 1.8 1 3" />
          <path d="M14 5c0 1.2 1 1.8 1 3" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...props}>
          <path d="M5 12.5a10 10 0 0 1 14 0" />
          <path d="M8.5 16a5 5 0 0 1 7 0" />
          <path d="M12 19.5h.01" />
        </svg>
      );
    case "tv":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      );
    case "parking":
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="3" />
          <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
        </svg>
      );
    case "security":
      return (
        <svg {...props}>
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
    case "breakfast":
      return (
        <svg {...props}>
          <path d="M4 11h12v3a6 6 0 0 1-12 0v-3Z" />
          <path d="M16 12h2a2 2 0 0 1 0 4h-2" />
          <path d="M6 20h10" />
          <path d="M8 5c0 1 .8 1.5.8 2.5" />
          <path d="M12 5c0 1 .8 1.5.8 2.5" />
        </svg>
      );
  }
}

export function FacilitiesSection() {
  return (
    <section
      id="fasilitas"
      aria-labelledby="fasilitas-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Kenyamanan Menginap
          </p>
          <h2
            id="fasilitas-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Fasilitas Villa
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Daftar fasilitas awal berdasarkan data listing online dan hanya akan
            ditampilkan final setelah dibenarkan pemilik.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Menunggu Konfirmasi Pemilik
        </span>
      </div>

      <div
        role="note"
        aria-label="Catatan status data fasilitas"
        className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF8F5] px-4 py-3.5 text-sm text-stone-700"
      >
        <span className="font-semibold text-stone-900">Catatan:</span> Daftar di
        bawah adalah draf awal dari listing online. Ketersediaan tiap fasilitas
        akan dikonfirmasi ulang bersama pemilik villa.
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FACILITY_HIGHLIGHTS.map((highlight) => (
          <figure
            key={highlight.id}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F5]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
              <Image
                src={highlight.imageSrc}
                alt={highlight.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-stone-900">
              {highlight.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <ul
        aria-label="Daftar fasilitas villa"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5"
      >
        {LISTING_FACILITIES.map((facility) => (
          <li
            key={facility.id}
            className="flex flex-col items-start gap-3 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200">
              <FacilityIcon icon={facility.icon} />
            </span>
            <span className="text-sm font-semibold text-stone-900">
              {facility.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

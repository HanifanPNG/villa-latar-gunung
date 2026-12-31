import { ROOM_INFO_LIST, ROOM_SUMMARY } from "./info-data";

export function RoomsSection() {
  const summaryStats = [
    { label: "Kamar Tidur", value: ROOM_SUMMARY.bedroomCount },
    { label: "Kamar Mandi", value: ROOM_SUMMARY.bathroomCount },
    { label: "Kapasitas Maksimal", value: ROOM_SUMMARY.maxCapacity },
    { label: "Biaya Tamu Tambahan", value: ROOM_SUMMARY.extraGuestFee },
  ];

  return (
    <section
      id="kamar"
      aria-labelledby="kamar-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Tata Ruang &amp; Kapasitas
          </p>
          <h2
            id="kamar-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Informasi Kamar
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Sewa berlaku untuk satu rumah penuh. Daftar kamar berikut hanya
            sebagai informasi tata ruang, bukan pilihan sewa per kamar.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Menunggu Konfirmasi Pemilik
        </span>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4"
          >
            <dt className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
              {stat.label}
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-stone-900">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ROOM_INFO_LIST.map((room) => (
          <article
            key={room.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F5]"
          >
            <div className="flex aspect-[16/10] flex-col items-center justify-center border-b border-stone-200 bg-gradient-to-br from-stone-100 to-emerald-50/60 px-4 text-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 text-emerald-900/70"
              >
                <path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" />
                <path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
                <path d="M3 16h18" />
              </svg>
              <span className="mt-2 text-xs font-medium text-stone-600">
                Placeholder foto {room.name.toLowerCase()}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-2 p-4">
              <h3 className="text-base font-semibold text-stone-900">
                {room.name}
              </h3>
              <p className="text-xs text-stone-600">
                <span className="font-semibold text-stone-800">
                  Jenis kasur:{" "}
                </span>
                {room.bedType}
              </p>
              <p className="text-xs leading-relaxed text-stone-600">
                <span className="font-semibold text-stone-800">
                  Fasilitas:{" "}
                </span>
                {room.facilities}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs text-stone-600">
        Untuk tarif sewa satu rumah per malam, lihat bagian{" "}
        <a
          href="#harga"
          className="font-semibold text-emerald-900 underline decoration-emerald-700/50 underline-offset-4 hover:text-emerald-800"
        >
          Harga Sewa &amp; Promo
        </a>
        .
      </p>
    </section>
  );
}

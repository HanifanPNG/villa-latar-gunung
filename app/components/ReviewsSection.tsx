import { APPROVED_REVIEWS } from "./info-data";

export function ReviewsSection() {
  if (APPROVED_REVIEWS.length === 0) {
    return (
      <section
        id="ulasan"
        aria-labelledby="ulasan-title"
        className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
              Pengalaman Tamu
            </p>
            <h2
              id="ulasan-title"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Ulasan Tamu
            </h2>
          </div>

          <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
            Belum Tersedia
          </span>
        </div>

        <div
          role="note"
          aria-label="Status ketersediaan ulasan"
          className="mt-5 rounded-2xl border border-dashed border-stone-300 bg-[#FAF8F5] p-5 text-sm leading-relaxed text-stone-600"
        >
          Ulasan tamu belum ditampilkan karena belum ada ulasan asli yang
          mendapat izin tayang dari pemilik. Kami tidak menampilkan ulasan
          karangan.
        </div>
      </section>
    );
  }

  return (
    <section
      id="ulasan"
      aria-labelledby="ulasan-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
          Pengalaman Tamu
        </p>
        <h2
          id="ulasan-title"
          className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
        >
          Ulasan Tamu
        </h2>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {APPROVED_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5"
          >
            <p className="text-sm leading-relaxed text-stone-700">
              &ldquo;{review.content}&rdquo;
            </p>
            <footer className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
              <span className="font-semibold text-stone-900">
                {review.author}
              </span>
              <span aria-hidden="true"> &middot; </span>
              <span>{review.stayMonth}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

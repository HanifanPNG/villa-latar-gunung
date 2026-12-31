import { GallerySection } from "./components/GallerySection";
import { NAV_ITEMS, SITE_CONFIG } from "./site-config";

export default function Home() {
  const remainingNavItems = NAV_ITEMS.filter((item) => item.href !== "#galeri");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <section
        id="hero"
        className="scroll-mt-20 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-10"
      >
        <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
          {SITE_CONFIG.locationShort}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
          {SITE_CONFIG.tagline}
        </p>
        <div className="mt-6">
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            Cek Ketersediaan
          </a>
        </div>
      </section>

      <GallerySection />

      {remainingNavItems.map((item) => (
        <section
          key={item.href}
          id={item.href.slice(1)}
          className="scroll-mt-20 rounded-2xl border border-stone-200/80 bg-white/80 p-6 sm:p-8"
        >
          <h2 className="text-xl font-semibold text-stone-900">{item.label}</h2>
          <p className="mt-2 text-sm text-stone-600">
            Bagian {item.label} akan diisi pada tahap fitur berikutnya.
          </p>
        </section>
      ))}
    </div>
  );
}

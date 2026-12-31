
import { GallerySection } from "./components/GallerySection";
import { NAV_ITEMS, SITE_CONFIG } from "./site-config";


export default function Home() {
  const remainingNavItems = NAV_ITEMS.filter((item) => item.href !== "#galeri");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <HeroSection />

      {NAV_ITEMS.map((item) => {
        if (item.href === "#harga") {
          return <PricingPromoSection key={item.href} />;
        }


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

        return (
          <section
            key={item.href}
            id={item.href.slice(1)}
            className="scroll-mt-20 rounded-2xl border border-stone-200/80 bg-white/80 p-6 sm:p-8"
          >
            <h2 className="text-xl font-semibold text-stone-900">
              {item.label}
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Bagian {item.label} akan diisi pada tahap fitur berikutnya.
            </p>
          </section>
        );
      })}
    </div>
  );
}

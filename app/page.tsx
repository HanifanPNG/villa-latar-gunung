
import { FacilitiesSection } from "./components/FacilitiesSection";
import { FaqSection } from "./components/FaqSection";
import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { PricingPromoSection } from "./components/PricingPromoSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { RoomsSection } from "./components/RoomsSection";
import { NAV_ITEMS } from "./site-config";


export default function Home() {
  const remainingNavItems = NAV_ITEMS.filter((item) => item.href !== "#galeri");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <HeroSection />

      {NAV_ITEMS.map((item) => {
        if (item.href === "#fasilitas") {
          return (
            <div key={item.href} className="flex flex-col gap-8">
              <FacilitiesSection />
              <RoomsSection />
            </div>
          );
        }

        if (item.href === "#harga") {
          return <PricingPromoSection key={item.href} />;
        }

        if (item.href === "#booking") {
          return (
            <div key={item.href} className="flex flex-col gap-8">
              <ReviewsSection />
              <section
                id="booking"
                className="scroll-mt-20 rounded-2xl border border-stone-200/80 bg-white/80 p-6 sm:p-8"
              >
                <h2 className="text-xl font-semibold text-stone-900">
                  {item.label}
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  Bagian {item.label} akan diisi pada tahap fitur berikutnya.
                </p>
              </section>
            </div>
          );
        }

        if (item.href === "#lokasi") {
          return <LocationSection key={item.href} />;
        }

        if (item.href === "#faq") {
          return <FaqSection key={item.href} />;
        }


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

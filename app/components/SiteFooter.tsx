import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from "../site-config";

export function SiteFooter() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer
      aria-label="Footer dan kontak"
      className="border-t border-stone-800 bg-stone-900 text-stone-200"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white">{SITE_CONFIG.name}</h2>
            <p className="text-sm leading-relaxed text-stone-300">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-stone-400">
              {SITE_CONFIG.address}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wider text-stone-100 uppercase">
              Bagian Halaman
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-stone-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wider text-stone-100 uppercase">
              Kontak Resmi
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-stone-400">WhatsApp: </span>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-300 underline decoration-emerald-500/50 underline-offset-4 transition-colors hover:text-emerald-200"
                  >
                    {SITE_CONFIG.whatsappDisplay || SITE_CONFIG.whatsappNumber}
                  </a>
                ) : (
                  <span className="text-stone-400">Belum dikonfirmasi pemilik</span>
                )}
              </li>
              <li>
                <span className="text-stone-400">Instagram: </span>
                {SITE_CONFIG.instagramUrl ? (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-stone-200 underline decoration-stone-500 underline-offset-4 transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.instagramHandle || SITE_CONFIG.instagramUrl}
                  </a>
                ) : (
                  <span className="text-stone-400">Belum dikonfirmasi pemilik</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-stone-800 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. Hak cipta dilindungi.
          </p>
          <p>{SITE_CONFIG.locationShort}</p>
        </div>
      </div>
    </footer>
  );
}

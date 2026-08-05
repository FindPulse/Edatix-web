const PLATFORMS = [
  "Amazon",
  "eBay Motors",
  "Google Shopping",
  "Walmart Marketplace",
  "Shopify",
  "WooCommerce",
  "BigCommerce",
];

export default function PlatformStrip() {
  const items = [...PLATFORMS, ...PLATFORMS];

  return (
    <section
      className="overflow-hidden border-y border-rubber-700/15 bg-surface py-7"
      aria-label="Platforms we work with"
    >
      <div className="mx-auto mb-4 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-rubber-700">
          Channels &amp; platforms we keep clean
        </p>
      </div>
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent"
          aria-hidden="true"
        />
        <div className="flex animate-marquee" aria-hidden="true">
          {items.map((name, i) => (
            <div key={i} className="mx-2.5 flex-none">
              <span className="whitespace-nowrap rounded-md border border-rubber-700/20 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {PLATFORMS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}

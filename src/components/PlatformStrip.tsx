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
  // Duplicate for seamless marquee loop
  const items = [...PLATFORMS, ...PLATFORMS];

  return (
    <section
      className="bg-white border-b border-slate-100 py-5 overflow-hidden"
      aria-label="Platforms we work with"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest text-center">
          We work with
        </p>
      </div>
      <div className="relative">
        {/* Fade masks */}
        <div
          className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        {/* Marquee track */}
        <div className="flex animate-marquee" aria-hidden="true">
          {items.map((name, i) => (
            <div key={i} className="flex-none mx-3">
              <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Screen-reader accessible list (hidden visually) */}
      <ul className="sr-only">
        {PLATFORMS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}

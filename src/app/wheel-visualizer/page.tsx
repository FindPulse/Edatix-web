import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import WheelVisualizer from "@/components/visualizer/WheelVisualizer";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wheel Visualizer Demo — See How It Works for Your Store",
  description:
    "Interactive wheel visualizer concept for tire & wheel retailers. One-car photo demo with real rim overlays — built by Edatix as a B2B storefront tool.",
  alternates: { canonical: "/wheel-visualizer" },
};

const breadcrumb = breadcrumbLd([
  { name: "Wheel Visualizer Demo", url: "/wheel-visualizer" },
]);

export default function WheelVisualizerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-rubber-atmosphere text-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-4">
              Interactive demo · B2B tool concept
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
              Wheel visualizer for your clients&apos; stores
            </h1>
            <p className="mt-5 text-lg text-graphite leading-relaxed">
              Tire and wheel retailers use visualizers to reduce purchase hesitation — customers see
              rims on a real vehicle before buying. This one-car photo demo shows what Edatix
              designs, builds, and integrates for sellers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge>One-car photo plate</Badge>
              <Badge>Plus-sizing levels</Badge>
              <Badge>Shareable URL params</Badge>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16 bg-surface">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-rubber-700/20 bg-white p-16 text-center text-graphite">
                Loading visualizer…
              </div>
            }
          >
            <WheelVisualizer />
          </Suspense>
        </Container>
      </section>

      {/* Featured product imagery */}
      <section className="py-12 bg-white border-t border-rubber-700/10">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-rubber-700 mb-6">
            Demo catalog imagery
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              images.elementRim,
              images.eldoradoSide,
              images.eldoradoAngle,
              images.eldoradoTread,
            ].map((img) => (
              <div
                key={img.src}
                className="relative aspect-square rounded-xl overflow-hidden bg-surface border border-rubber-700/10"
              >
                <Image src={img.src} alt={img.alt} fill className="object-contain p-3" sizes="200px" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-surface border-t border-rubber-700/10">
        <Container>
          <div className="max-w-2xl mb-12">
            <p className="text-rubber-700 text-sm font-semibold uppercase tracking-widest mb-3">
              How the real thing works
            </p>
            <h2 className="text-3xl font-bold text-ink">
              What you need for a production wheel visualizer
            </h2>
            <p className="mt-4 text-graphite leading-relaxed">
              Edatix doesn&apos;t sell wheels — we build the data layer and storefront tools that
              wheel &amp; tire retailers need. A production visualizer combines three asset types:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Vehicle image library",
                body: "Side-view photos for thousands of YMM combinations — typically licensed from EVOX Images. Each template has calibrated wheel mount points.",
              },
              {
                step: "02",
                title: "Wheel & tire product images",
                body: "Transparent PNGs of each rim. Your catalog SKUs mapped to fitment data — diameter, width, offset, bolt pattern.",
              },
              {
                step: "03",
                title: "Composition engine",
                body: "API or custom pipeline that overlays rim images onto vehicle templates — Wheel-Size Configurator, Canvas/WebGL, or AI tools.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-rubber-700/15 bg-white p-6 hover:border-rim/40 transition-colors"
              >
                <span className="text-4xl font-black text-chrome">{item.step}</span>
                <h3 className="text-lg font-bold text-ink mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-graphite leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-rubber-atmosphere p-8 md:p-10 text-white border border-rubber-800">
            <h3 className="text-xl font-bold mb-4">Where Edatix fits</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-graphite">
              {[
                "ACES/PIES fitment data powering the YMM selector",
                "Wheel catalog normalization (SKU → rim image URL, specs)",
                "Visualizer UX design + Shopify/WooCommerce integration",
                "Fitment validation so displayed wheels actually fit",
                "MAP-compliant product cards linked from the visualizer",
                "Ongoing catalog updates when manufacturers add new SKUs",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="text-rim mt-0.5 flex-shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                href="/contact"
                trackEvent="book_audit_click"
                trackLabel="wheel_visualizer_page"
              >
                Discuss a visualizer for your clients
              </Button>
              <Button href="/services/add-ons" variant="ghost">
                See add-on services
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

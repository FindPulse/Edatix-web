import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import AudienceExplorer from "@/components/sections/AudienceExplorer";
import CTABand from "@/components/sections/CTABand";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tire & Wheel E-Commerce Data Services for Retailers, Wholesalers & Distributors",
  description:
    "Edatix serves tire and wheel retailers, wholesalers, and distributors — fitment data, MAP compliance, and catalog ops tuned to how each business actually runs.",
  alternates: { canonical: "/who-we-serve" },
};

const audiences = [
  {
    id: "retailers",
    label: "Retailers",
    hook: "DTC, marketplaces, or both",
    story:
      "You might run a Shopify store, sell on Amazon and eBay Motors, and still get walk-in questions about fitment. Every channel needs the same truth — size, load rating, bolt pattern — and one bad field costs you a return you didn't budget for.",
    pains: [
      "Wrong-fit orders that eat freight both ways and show up in reviews",
      "Listings suppressed because a spec field doesn't match what Amazon expects",
      "MAP pricing that slips on one channel and starts a race to the bottom",
    ],
    services: [
      { title: "Catalog ops", href: "/services/product-listings" },
      { title: "Pricing & MAP", href: "/services/pricing" },
      { title: "Fitment chatbot", href: "/fitment-chatbot" },
    ],
    image: images.pageWhoRetail,
  },
  {
    id: "wholesalers",
    label: "Wholesalers",
    hook: "High SKU count, dealer tiers",
    story:
      "You're not maintaining 500 SKUs — you're babysitting twenty thousand. Dealer pricing changes by tier, rebates open and close mid-quarter, and your feed has to stay clean for every account in the network.",
    pains: [
      "Catalog drift when nobody's watching manufacturer discontinuations",
      "Rebate pricing applied to the wrong SKUs — or missed entirely",
      "Dealer data that lands differently in every portal you syndicate to",
    ],
    services: [
      { title: "Catalog ops", href: "/services/product-listings" },
      { title: "Pricing & MAP", href: "/services/pricing" },
      { title: "Flexible add-ons", href: "/services/add-ons" },
    ],
    image: images.pageWhoWholesale,
  },
  {
    id: "distributors",
    label: "Distributors",
    hook: "Brands, channels, freight",
    story:
      "You move product and data at the same time. The same wheel shouldn't read three different ways across your B2B portal, marketplace feeds, and EDI — but it often does. And every oversized shipment is a margin decision you can't see until month-end.",
    pains: [
      "Multi-channel data that disagrees with itself downstream",
      "Manufacturer feeds from dozens of brands landing all at once",
      "LTL and dim-weight charges that vary by carrier and nobody's auditing",
    ],
    services: [
      { title: "Catalog ops", href: "/services/product-listings" },
      { title: "Freight & orders", href: "/services/orders-shipping" },
      { title: "Flexible add-ons", href: "/services/add-ons" },
    ],
    image: images.pageWhoDistributor,
  },
];

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        heading={
          <>
            Built for every tier
            <br />
            of tire &amp; wheel.
          </>
        }
        subheading="Retailers, wholesalers, distributors — different operations, same messy data problems. We work with all three, and we don't pretend one playbook fits everyone."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
        image={images.pageWhoHero}
      />

      <AudienceExplorer audiences={audiences} />

      <CTABand
        heading="Your operation deserves someone who speaks tire."
        subtext="Thirty minutes, no pitch deck. We'll look at your catalog, channels, and pain points — and tell you honestly if we're a fit."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}

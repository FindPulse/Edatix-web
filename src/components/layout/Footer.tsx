import Link from "next/link";
import NewsletterForm from "@/components/sections/NewsletterForm";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const serviceLinks = [
  { label: "Product Listings & Catalog Data", href: "/services/product-listings" },
  { label: "Pricing Management", href: "/services/pricing" },
  { label: "Orders & Shipping", href: "/services/orders-shipping" },
  { label: "Add-ons & Flexible Plans", href: "/services/add-ons" },
];

const companyLinks = [
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Resources", href: "/resources" },
  { label: "Free Fitment Chatbot", href: "/fitment-chatbot" },
  { label: "Wheel Visualizer Demo", href: "/wheel-visualizer" },
];

export default function Footer() {
  return (
    <footer className="bg-rubber-950 text-graphite mt-auto">
      <div className="border-b border-rubber-800">
        <Container className="py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-white text-sm font-semibold">
                Field notes on tire &amp; wheel e-commerce data
              </p>
              <p className="text-rubber-700 text-xs mt-1">
                Practical insights on catalog ops, MAP compliance, and freight — no spam.
              </p>
            </div>
            <div className="flex-shrink-0">
              <NewsletterForm />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="text-white font-bold text-xl tracking-tight">
              Edatix
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Done-for-you e-commerce data and operations — built exclusively for the tire &amp; wheel industry.
            </p>
            <Button href="/contact" size="sm" className="mt-4">
              Book a Free Audit
            </Button>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-chrome transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-chrome transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:info@edatix.com" className="hover:text-chrome transition-colors break-all">
                  info@edatix.com
                </a>
              </li>
              <li className="mt-4">
                <Link href="/contact" className="hover:text-chrome transition-colors">
                  Book a call →
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-chrome transition-colors">
                  FAQ →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-rubber-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Edatix. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-chrome transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-chrome transition-colors">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

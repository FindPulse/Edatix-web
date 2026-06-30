import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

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
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto">
      {/* Newsletter band */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-white text-sm font-semibold">
                Field notes on tire &amp; wheel e-commerce data
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Practical insights on catalog ops, MAP compliance, and freight — no spam.
              </p>
            </div>
            <div className="flex-shrink-0">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      {/* Main footer columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand column */}
          <div>
            <Link href="/" className="text-white font-bold text-xl tracking-tight">
              Edatix
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Done-for-you e-commerce data and operations — built exclusively for the tire &amp; wheel industry.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
            >
              Book a Free Audit
            </Link>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:info@edatix.com" className="hover:text-white transition-colors break-all">
                  info@edatix.com
                </a>
              </li>
              <li className="mt-4">
                <Link href="/contact" className="hover:text-white transition-colors">
                  Book a call →
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Edatix. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

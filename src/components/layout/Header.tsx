"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Wheel Visualizer", href: "/wheel-visualizer" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="bg-rubber-950 sticky top-0 z-50 border-b border-rubber-800">
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-white font-bold text-xl tracking-tight">Edatix</span>
            <span className="hidden sm:inline text-rim text-sm font-medium">
              Tire &amp; Wheel Data
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors pb-1 ${
                    active ? "text-white" : "text-graphite hover:text-chrome"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rim rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Button
              href="/contact"
              size="sm"
              className="hidden md:inline-flex"
              trackEvent="book_audit_click"
              trackLabel="header_desktop"
            >
              Book a Free Audit
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-graphite hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div className="md:hidden bg-rubber-900 border-t border-rubber-800">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 text-sm font-medium px-2 py-2.5 rounded-md transition-colors ${
                    active
                      ? "text-white bg-rubber-800"
                      : "text-graphite hover:text-white hover:bg-rubber-800/50"
                  }`}
                >
                  {active && (
                    <span className="w-1 h-4 bg-rim rounded-full flex-shrink-0" aria-hidden="true" />
                  )}
                  {link.label}
                </Link>
              );
            })}
            <Button
              href="/contact"
              size="sm"
              className="mt-2 w-full"
              trackEvent="book_audit_click"
              trackLabel="header_mobile"
              onClick={() => setMobileOpen(false)}
            >
              Book a Free Audit
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

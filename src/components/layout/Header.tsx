"use client";

import Link from "next/link";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { serviceCategories } from "@/lib/service-categories";

const navLinks = [
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Wheel Visualizer", href: "/wheel-visualizer" },
  { label: "About", href: "/about" },
];

const serviceIcons: Record<string, ReactNode> = {
  catalog: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  pricing: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  freight: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  addons: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  ),
};

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const servicesActive = pathname.startsWith("/services");

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openServices = () => {
    if (servicesTimeout.current) clearTimeout(servicesTimeout.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    servicesTimeout.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const navLinkClass = (active: boolean) =>
    `relative text-sm font-medium transition-colors pb-1 ${
      active ? "text-white" : "text-chrome/85 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-rubber-800 bg-rubber-950">
      <Container>
        <div className="flex h-[4.25rem] items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md border border-rubber-700 bg-rubber-900 transition-colors group-hover:border-rim/50"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-rim shadow-[0_0_8px_rgba(197,201,206,0.45)]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-white">Edatix</span>
              <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-rim sm:block">
                Tire &amp; Wheel Data
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {/* Services dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  servicesActive || servicesOpen
                    ? "text-white"
                    : "text-chrome/85 hover:bg-rubber-900 hover:text-white"
                }`}
              >
                Services
                <ChevronDown open={servicesOpen} />
                {servicesActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-rim" />
                )}
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full z-50 mt-2 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2">
                  <div className="overflow-hidden rounded-xl border border-rubber-700/80 bg-rubber-900 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                    <div className="border-b border-rubber-800 px-5 py-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-rim">What we do</p>
                      <p className="mt-1 text-sm text-fog">
                        Four services built exclusively for tire &amp; wheel e-commerce.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-px bg-rubber-800/60 p-px">
                      {serviceCategories.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            className={`group flex gap-3 bg-rubber-900 p-4 transition-colors hover:bg-rubber-800/80 ${
                              active ? "ring-1 ring-inset ring-rim/40" : ""
                            }`}
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rubber-700 bg-rubber-950 text-rim transition-colors group-hover:border-rim/40 group-hover:text-chrome">
                              {serviceIcons[item.id]}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-white group-hover:text-chrome">
                                {item.shortLabel}
                              </span>
                              <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-silver/90">
                                {item.title}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="border-t border-rubber-800 bg-rubber-950/50 px-5 py-3">
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-rim transition-colors hover:text-white"
                      >
                        View all services
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3 py-2 ${navLinkClass(active)}`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-rim" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="/contact"
              size="sm"
              className="hidden shadow-lg shadow-chrome/10 md:inline-flex"
              trackEvent="book_audit_click"
              trackLabel="header_desktop"
            >
              Book a Free Audit
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md p-2 text-chrome/85 transition-colors hover:bg-rubber-900 hover:text-white lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-rubber-800 bg-rubber-950 lg:hidden">
          <div className="px-4 py-4">
            {/* Services accordion */}
            <div className="mb-1">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  servicesActive
                    ? "bg-rubber-800 text-white"
                    : "text-chrome/85 hover:bg-rubber-900 hover:text-white"
                }`}
                aria-expanded={mobileServicesOpen}
              >
                <span className="flex items-center gap-2.5">
                  {servicesActive && (
                    <span className="h-4 w-1 rounded-full bg-rim" aria-hidden="true" />
                  )}
                  Services
                </span>
                <ChevronDown open={mobileServicesOpen} />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-0.5 pl-3">
                  {serviceCategories.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        pathname === item.href
                          ? "bg-rubber-800 text-white"
                          : "text-chrome/85 hover:bg-rubber-900 hover:text-white"
                      }`}
                    >
                      <span className="text-rim">{serviceIcons[item.id]}</span>
                      {item.shortLabel}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-rim hover:text-white"
                  >
                    All services →
                  </Link>
                </div>
              )}
            </div>

            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-rubber-800 text-white"
                      : "text-chrome/85 hover:bg-rubber-900 hover:text-white"
                  }`}
                >
                  {active && (
                    <span className="h-4 w-1 rounded-full bg-rim" aria-hidden="true" />
                  )}
                  {link.label}
                </Link>
              );
            })}

            <Button
              href="/contact"
              size="sm"
              className="mt-4 w-full"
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

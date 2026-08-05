import Link from "next/link";
import { SERVICE_ROUTES, type ServiceRouteId } from "@/lib/service-routes";

interface ServiceDetailNavProps {
  activeId: ServiceRouteId;
}

export default function ServiceDetailNav({ activeId }: ServiceDetailNavProps) {
  return (
    <nav
      aria-label="Service categories"
      className="border-b border-rubber-700/10 bg-white py-4 md:py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="scrollbar-none flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible">
          {SERVICE_ROUTES.map((s, i) => {
            const active = s.id === activeId;
            const inner = (
              <>
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                    active ? "text-rim" : "text-muted"
                  }`}
                >
                  0{i + 1}
                </span>
                <span className="mt-2 block text-sm font-bold md:text-base">{s.shortLabel}</span>
                <span
                  className={`mt-1 block text-xs leading-relaxed ${
                    active ? "text-fog" : "text-subtle"
                  }`}
                >
                  {s.eyebrow}
                </span>
              </>
            );

            if (active) {
              return (
                <span
                  key={s.id}
                  aria-current="page"
                  className="min-w-[11.5rem] shrink-0 rounded-2xl border border-rubber-950 bg-rubber-950 p-4 text-white shadow-lg shadow-rubber-950/20 md:min-w-0 md:p-5"
                >
                  {inner}
                </span>
              );
            }

            return (
              <Link
                key={s.id}
                href={s.href}
                className="min-w-[11.5rem] shrink-0 rounded-2xl border border-rubber-700/20 bg-surface p-4 text-ink transition-all hover:border-rim/40 hover:bg-white hover:shadow-md md:min-w-0 md:p-5"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

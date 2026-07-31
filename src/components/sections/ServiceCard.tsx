import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/images";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: SiteImage;
  eyebrow?: string;
  /** Product SKUs use contain; lifestyle/ops photos use cover. */
  imageFit?: "contain" | "cover";
}

export default function ServiceCard({
  title,
  description,
  href,
  image,
  eyebrow,
  imageFit = "cover",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-white transition-all hover:border-rim/50 hover:shadow-[0_12px_40px_rgba(11,11,12,0.08)]"
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden ${
          imageFit === "contain"
            ? "bg-[radial-gradient(ellipse_at_center,_#2a2a2e_0%,_#0b0b0c_72%)]"
            : "bg-rubber-900"
        }`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className={
            imageFit === "contain"
              ? "object-contain p-6 transition-transform duration-500 group-hover:scale-105 md:p-8"
              : "object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          }
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {imageFit === "cover" && (
          <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/50 via-transparent to-transparent" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-rubber-700">
            {eyebrow}
          </p>
        )}
        <h3 className="text-lg font-bold text-ink md:text-xl">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">{description}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-all group-hover:gap-2.5 group-hover:text-rubber-700">
          Explore service <span aria-hidden="true" className="text-rim">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

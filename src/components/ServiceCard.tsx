import Link from "next/link";
import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
}

export default function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-orange-400 hover:shadow-md transition-all group">
      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500 mb-4">
        {icon}
      </div>
      <h3 className="text-slate-900 font-semibold text-lg mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-5">{description}</p>
      <Link
        href={href}
        className="text-orange-500 hover:text-orange-600 text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all"
      >
        Learn more <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

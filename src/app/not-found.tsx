import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white min-h-[70vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Big 404 */}
        <div className="text-8xl sm:text-9xl font-black text-slate-100 leading-none select-none mb-6">
          404
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">Page not found.</h1>
        <p className="text-slate-600 text-lg leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Try one of the
          links below.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link
            href="/"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Go home
          </Link>
          <Link
            href="/services"
            className="border border-slate-300 hover:border-slate-500 text-slate-700 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Our services
          </Link>
          <Link
            href="/contact"
            className="border border-slate-300 hover:border-slate-500 text-slate-700 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Contact us
          </Link>
        </div>

        <div className="border-t border-slate-100 pt-8">
          <p className="text-slate-400 text-sm">
            Looking for something specific?{" "}
            <a href="mailto:info@edatix.com" className="text-orange-500 hover:text-orange-600 transition-colors">
              Email us
            </a>{" "}
            and we&apos;ll point you in the right direction.
          </p>
        </div>
      </div>
    </div>
  );
}

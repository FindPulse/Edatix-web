import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white min-h-[70vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Big 404 */}
        <div className="text-8xl sm:text-9xl font-black text-chrome leading-none select-none mb-6">
          404
        </div>

        <h1 className="text-3xl font-bold text-ink mb-4">Page not found.</h1>
        <p className="text-graphite text-lg leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Try one of the
          links below.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link
            href="/"
            className="bg-chrome hover:bg-white text-chrome-ink font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Go home
          </Link>
          <Link
            href="/services"
            className="border border-rubber-700/30 hover:border-rim text-ink/80 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Our services
          </Link>
          <Link
            href="/contact"
            className="border border-rubber-700/30 hover:border-rim text-ink/80 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Contact us
          </Link>
        </div>

        <div className="border-t border-rubber-700/10 pt-8">
          <p className="text-graphite text-sm">
            Looking for something specific?{" "}
            <a href="mailto:info@edatix.com" className="text-rim hover:text-rubber-700 transition-colors">
              Email us
            </a>{" "}
            and we&apos;ll point you in the right direction.
          </p>
        </div>
      </div>
    </div>
  );
}

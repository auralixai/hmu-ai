import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-black">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-bold text-white">hmu.ai</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Automate, streamline, and strategize for businesses.
            </p>
            <a
              href="mailto:hello@hmu.ai"
              className="mt-3 inline-block text-sm text-blue-400 hover:text-blue-300"
            >
              hello@hmu.ai
            </a>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="flex flex-col gap-2">
              <Link href="/pricing" className="text-gray-300 hover:text-white">
                Offer
              </Link>
              <Link href="/insider" className="text-gray-300 hover:text-white">
                Insider
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-white">
                Contact
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/use-cases" className="text-gray-300 hover:text-white">
                Use cases
              </Link>
              <Link href="/library" className="text-gray-300 hover:text-white">
                Library
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="text-gray-300 hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-300 hover:text-white">
                Terms
              </Link>
              <Link href="/unsubscribe" className="text-gray-300 hover:text-white">
                Unsubscribe
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-10 text-sm text-gray-500">© 2026 hmu.ai. Houston, Texas.</p>
      </div>
    </footer>
  );
}

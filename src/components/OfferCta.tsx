import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function OfferCta({
  heading = "Work with Danny on sales and operations.",
  compact = false,
}: {
  heading?: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-sm text-gray-400">
          Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black hover:bg-gray-200"
          >
            Apply
          </Link>
          <Link
            href="/insider"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-bold text-white hover:bg-white/5"
          >
            Insider
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-950 px-6 py-12 text-center md:px-12">
      <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{heading}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-gray-400">
        Danny Torres works embedded with a small number of clients on sales and operations systems.
        Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application. Q1 client slots are open.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/contact"
          className="inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-500"
        >
          Map Your Architecture
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
        <Link
          href="/insider"
          className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-bold text-white hover:bg-white/5"
        >
          Get the Insider
        </Link>
      </div>
    </div>
  );
}

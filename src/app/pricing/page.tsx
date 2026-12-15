import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Embedded consulting",
  description:
    "Embedded consulting with Danny Torres starts at $5,000/month, by application. Q1 client slots are open. Houston, in person weekly when you are local.",
  path: "/pricing",
});

const points = [
  "Danny works inside the business on sales and operations systems.",
  "The focus is bids, quotes, estimates, and the follow-up after them.",
  "He takes a small number of clients at a time.",
  "He is based in Houston and meets in person weekly when you are local.",
  "You start by applying. Danny replies by email.",
];

export default function Pricing() {
  return (
    <div className="bg-black text-white">
      <div className="container mx-auto max-w-3xl px-4 py-20 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Offer</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Embedded consulting
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          Starting at $5,000/month. By application. Q1 client slots are open.
        </p>
        <p className="mt-8 text-5xl font-bold tracking-tight">
          $5,000<span className="text-2xl font-medium text-gray-400">/month</span>
        </p>
        <p className="mt-3 text-sm text-gray-500">Starting price. Scope is agreed after Danny accepts an application.</p>

        <ul className="mt-10 space-y-4">
          {points.map((point) => (
            <li key={point} className="rounded-2xl border border-white/10 bg-zinc-950 px-5 py-4 text-gray-200">
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-500"
          >
            Apply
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
    </div>
  );
}

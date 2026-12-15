import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { offerLine } from "@/lib/offer";

export const metadata = pageMeta({
  title: "Embedded consulting",
  description: `${offerLine} Q1 client slots are open. Houston, in person weekly when you are local.`,
  path: "/pricing",
});

const tiers = [
  {
    name: "Core Deployment",
    price: "$3,000",
    detail: "Monthly. By application.",
    cta: "Map Your Architecture",
    featured: true,
  },
  {
    name: "Fractional Revenue Architect",
    price: "$7,500",
    detail: "Monthly. By application.",
    cta: "Apply",
    featured: false,
  },
];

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
      <div className="container mx-auto max-w-5xl px-4 py-20 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Offer</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Embedded consulting
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
          Two monthly tiers. Both are by application. Q1 client slots are open.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-3xl border p-8 ${
                tier.featured
                  ? "border-blue-500/40 bg-zinc-900"
                  : "border-white/10 bg-zinc-950"
              }`}
            >
              <h2 className="text-2xl font-bold">{tier.name}</h2>
              <p className="mt-6 text-5xl font-bold tracking-tight">
                {tier.price}
                <span className="text-2xl font-medium text-gray-400">/month</span>
              </p>
              <p className="mt-3 text-sm text-gray-400">{tier.detail}</p>
              <Link
                href="/contact"
                className={`mt-8 inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-bold ${
                  tier.featured
                    ? "bg-blue-600 text-white hover:bg-blue-500"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
              >
                {tier.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <ul className="mt-10 space-y-4">
          {points.map((point) => (
            <li key={point} className="rounded-2xl border border-white/10 bg-zinc-950 px-5 py-4 text-gray-200">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

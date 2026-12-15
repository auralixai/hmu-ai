import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Target, Users, Zap, Code, PenTool, TrendingUp, Building } from "lucide-react";
import { industries } from "../../data/industries";
import { OfferCta } from "@/components/OfferCta";
import { pageMeta } from "@/lib/seo";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  "e-commerce": TrendingUp,
  "real-estate": Building,
  "marketing-agencies": Target,
  "content-creators": PenTool,
  "saas-founders": Code,
  "consultants": Users,
  "freelance-developers": Zap,
  "online-coaches": Bot,
};

export const metadata = pageMeta({
  title: "Reference notes",
  description:
    "Industry notes from hmu.ai. Danny Torres works embedded with businesses on sales and operations systems, starting at $5,000/month.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-black py-20 text-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Reference</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">Notes by industry</h1>
          <p className="mt-6 text-lg text-gray-300">
            These pages are reference notes. The work hmu.ai sells is embedded consulting with Danny Torres, starting at $5,000/month, by application.
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => {
            const Icon = iconMap[industry.slug] || Bot;
            return (
              <Link
                key={industry.slug}
                href={`/use-cases/${industry.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-gray-800 bg-zinc-950 p-6 hover:border-blue-500/50"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mb-3 text-xl font-bold">{industry.name}</h2>
                <p className="mb-6 flex-grow text-sm text-gray-400">Reference notes for {industry.name}.</p>
                <div className="mt-auto flex items-center text-sm font-semibold text-blue-400">
                  Open notes
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>

        <OfferCta heading="Apply if the work is bids, quotes, and follow-up." />
      </div>
    </div>
  );
}

import { agentUseCases } from "@/data/agents";
import { industries } from "@/data/industries";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Briefcase, Hammer, DollarSign, Code, Target, ArrowUpRight } from "lucide-react";
import { OfferCta } from "@/components/OfferCta";
import type { Metadata } from "next";

const agentTypeData = {
  architect: { name: "Architect", icon: Briefcase, color: "blue", description: "High-level strategic planning, system design, and project roadmapping." },
  builder: { name: "Builder", icon: Hammer, color: "green", description: "Hands-on execution, coding, content creation, and technical implementation." },
  money: { name: "Money", icon: DollarSign, color: "yellow", description: "Financial analysis, revenue tracking, payment processing, and market insights." },
  operator: { name: "Operator", icon: Code, color: "purple", description: "Daily operations, process automation, customer support, and system maintenance." },
};

// Helper to map colors to Tailwind classes
const themeMap = {
  blue: { text: "text-blue-400", ring: "ring-blue-500/30", bg: "bg-blue-500/10" },
  green: { text: "text-green-400", ring: "ring-green-500/30", bg: "bg-green-500/10" },
  yellow: { text: "text-yellow-400", ring: "ring-yellow-500/30", bg: "bg-yellow-500/10" },
  purple: { text: "text-purple-400", ring: "ring-purple-500/30", bg: "bg-purple-500/10" },
};

export async function generateStaticParams() {
  const params = [];
  const agentTypeSlugs = ["architect", "builder", "money", "operator"];
  for (const industry of industries) {
    for (const agentType of agentTypeSlugs) {
      params.push({ industry: industry.slug, agentType });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string; agentType: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const industry = industries.find(i => i.slug === resolvedParams.industry);
  const agentTypeInfo = agentTypeData[resolvedParams.agentType as keyof typeof agentTypeData];

  if (!industry || !agentTypeInfo) {
    return {
      title: "Not Found"
    }
  }

  return {
    title: `${agentTypeInfo.name} notes for ${industry.name}`,
    description: `Reference notes on ${agentTypeInfo.name.toLowerCase()} work for ${industry.name}. hmu.ai is embedded consulting, starting at $5,000/month.`,
    alternates: { canonical: `/use-cases/${industry.slug}/roles/${resolvedParams.agentType}` },
  };
}

export default async function AgentTypePage({ params }: { params: Promise<{ industry: string; agentType: string }> }) {
  const resolvedParams = await params;
  const { industry: industrySlug, agentType: agentTypeSlug } = resolvedParams;

  const industry = industries.find(i => i.slug === industrySlug);
  const agentTypeInfo = agentTypeData[agentTypeSlug as keyof typeof agentTypeData];

  if (!industry || !agentTypeInfo) {
    notFound();
  }

  const filteredAgents = agentUseCases.filter(a => 
    a.industrySlug === industrySlug && 
    a.agentType.toLowerCase() === agentTypeSlug
  );

  const Icon = agentTypeInfo.icon;
  const theme = themeMap[agentTypeInfo.color as keyof typeof themeMap];

  return (
    <div className="w-full">
      <section className={`py-20 md:py-28 bg-zinc-950 border-b border-gray-800`}>
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="flex justify-center items-center mb-6">
             <div className={`relative w-16 h-16 flex items-center justify-center bg-black rounded-2xl ring-4 ${theme.ring}`}>
               <Icon className={`h-8 w-8 ${theme.text}`} />
             </div>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {agentTypeInfo.name} notes
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-gray-300">
            Reference notes for <strong className="text-white">{industry.name}</strong>. {agentTypeInfo.description}
          </p>
          <div className="mt-8 text-sm">
             <Link href={`/use-cases/${industry.slug}`} className="text-gray-500 hover:text-white transition-colors flex items-center justify-center gap-2 group">
                <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to {industry.name}
             </Link>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAgents.map(agent => (
              <Link
                key={agent.slug}
                href={`/use-cases/${industrySlug}/roles/${agentTypeSlug}/${agent.slug}`}
                className="group block h-full"
              >
                <div className="flex flex-col p-8 border border-gray-800 rounded-3xl bg-zinc-950 hover:border-white/20 hover:bg-zinc-900 transition-all duration-300 h-full relative overflow-hidden">
                  <div className="flex items-center gap-4 mb-4">
                     <Target className={`h-5 w-5 ${theme.text} flex-shrink-0`} />
                     <h3 className="font-semibold text-lg text-white group-hover:text-blue-400 transition-colors">{agent.taskName}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-6">{agent.taskName}</p>
                  <div className="flex items-center justify-end text-xs font-semibold text-gray-500 group-hover:text-white transition-colors mt-auto">
                    Read the note <ArrowUpRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/5 bg-zinc-950 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <OfferCta />
        </div>
      </section>
    </div>
  );
}

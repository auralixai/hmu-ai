import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="bg-black text-white">
      <section className="relative">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="container relative mx-auto min-w-0 px-4 py-20 md:px-6 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">
            Houston
          </p>
          <h1 className="mt-4 max-w-4xl font-bold text-balance text-white">
            Automate, streamline, and strategize.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-100 md:text-xl">
            hmu.ai helps businesses that are falling behind on bids, quotes, and estimates.
            Speed to estimate and follow-up decide more deals than owners realize.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-500"
            >
              Apply for a Q1 slot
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
      </section>

      <section className="border-t border-white/10">
        <div className="container mx-auto grid gap-6 px-4 py-16 md:grid-cols-3 md:px-6">
          {[
            {
              title: "Automate",
              body: "Take the repetitive parts of quoting and follow-up off a person's memory, so the next step happens.",
            },
            {
              title: "Streamline",
              body: "Tighten how a request becomes an estimate and how that estimate gets followed up. Fewer bids slip through.",
            },
            {
              title: "Strategize",
              body: "Build the sales and operations system around how the business actually runs, with Danny in the work.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">A Houston example</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              For a truss manufacturer here in Houston, we rebuilt how quotes and follow-ups are handled so estimates go out faster and fewer bids slip through.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-500">By application</p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm text-gray-400">Core Deployment</p>
                <p className="text-4xl font-bold tracking-tight">$3,000<span className="text-2xl text-gray-400">/month</span></p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Fractional Revenue Architect</p>
                <p className="text-4xl font-bold tracking-tight">$7,500<span className="text-2xl text-gray-400">/month</span></p>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-gray-300">
              Both tiers are monthly and by application. Q1 client slots are open.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Map Your Architecture
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Danny Torres</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">
              Danny has been building businesses since 2006. He is Head of Strategy and Sales at FacilityOps.ai. He works embedded with a small number of clients, building sales and operations systems. He is based in Houston and meets in person weekly when the client is local.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
            <h2 className="text-2xl font-bold">hmu.ai Insider</h2>
            <p className="mt-3 leading-relaxed text-gray-400">
              Weekly, hyper-technical breakdowns of autonomous sales pipelines. No fluff.
            </p>
            <Link
              href="/insider"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black hover:bg-gray-200"
            >
              Sign up
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

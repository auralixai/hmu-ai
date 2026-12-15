import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Houston",
  description:
    "Danny Torres is based in Houston and meets local clients in person weekly as part of an embedded consulting engagement. Apply to talk.",
  path: "/workshops",
});

export default function Workshops() {
  return (
    <div className="bg-black text-white">
      <div className="container mx-auto max-w-3xl px-4 py-20 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Houston</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">In person, when you are local</h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          Danny Torres is based in Houston. When a client is local, he meets in person weekly as part of the embedded consulting engagement. There is no public seat for sale on this page.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-gray-300">
          Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application. Q1 client slots are open.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-500"
        >
          Apply
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

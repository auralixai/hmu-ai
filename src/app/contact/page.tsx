import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Apply to work with Danny Torres. Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application.",
  path: "/contact",
});

export default function Contact() {
  return (
    <div className="bg-black text-white">
      <div className="container mx-auto max-w-5xl px-4 py-20 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Apply</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">Contact Danny</h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">
            Tell him about the business and where bids, quotes, or follow-up get stuck. Q1 client slots are open. Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-950 p-6">
              <Mail className="mt-1 h-6 w-6 shrink-0 text-blue-400" />
              <div>
                <h2 className="font-bold">Email</h2>
                <a href="mailto:hello@hmu.ai" className="text-blue-400 hover:text-blue-300">
                  hello@hmu.ai
                </a>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-950 p-6">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-blue-400" />
              <div>
                <h2 className="font-bold">Houston</h2>
                <p className="text-gray-400">In person weekly when you are local.</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

import { DraftNotice } from "@/components/DraftNotice";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms",
  description:
    "Draft terms for hmu.ai. Consulting starts only after Danny Torres accepts an application and both sides agree in writing.",
  path: "/terms",
});

export default function Terms() {
  return (
    <div className="bg-black text-white">
      <article className="container mx-auto max-w-3xl px-4 py-20 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Terms</h1>
        <div className="mt-6">
          <DraftNotice />
        </div>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            These terms cover use of hmu.ai, operated by Danny Torres in Houston, Texas. Questions go to{" "}
            <a className="text-blue-400 hover:text-blue-300" href="mailto:hello@hmu.ai">
              hello@hmu.ai
            </a>
            .
          </p>
          <section>
            <h2 className="text-2xl font-bold text-white">The consulting engagement</h2>
            <p className="mt-3">
              The public offer is two monthly tiers, by application: Core Deployment at $3,000/month and Fractional Revenue Architect at $7,500/month. Work starts only after Danny accepts an application and you both agree in writing. That written agreement controls the scope, the term, and the fee. An open Q1 slot is an invitation to apply. It is not an acceptance of every application.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">The Insider email</h2>
            <p className="mt-3">
              The hmu.ai Insider is a free weekly email. You can unsubscribe by replying unsubscribe or by emailing hello@hmu.ai. The unsubscribe page explains how.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Site content</h2>
            <p className="mt-3">
              Pages, library entries, and use-case notes are general information about sales and operations. They are not legal, financial, or professional advice for your business. Decisions you make from that material are yours.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Payments</h2>
            <p className="mt-3">
              The site currently takes applications by the contact form and by email to hello@hmu.ai. If a card payment is offered later, the amount shown at checkout is the amount charged, and a separate note will say what you receive. A successful older payment is followed up by email. This site does not automatically deliver a file after payment.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Using the site</h2>
            <p className="mt-3">
              Do not misuse the forms, try to break the site, or send unlawful content. Danny may ignore messages that look like spam or abuse.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Liability</h2>
            <p className="mt-3">
              The public site is provided as available. Consulting work is governed by the written agreement for that engagement, not by this page alone. These terms are governed by the laws of the State of Texas.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Changes</h2>
            <p className="mt-3">
              Danny may update these terms by posting a new version on this page. The draft banner stays up until he approves the wording.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}

import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Payment received",
  description: "Danny Torres will follow up by email after a payment.",
  path: "/checkout/success",
  noIndex: true,
});

export default function CheckoutSuccess() {
  return (
    <div className="bg-black text-white">
      <div className="container mx-auto max-w-2xl px-4 py-24 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Payment received</h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          Thank you. Danny will follow up at the email you used at checkout.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black hover:bg-gray-200"
          >
            Back home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-bold text-white hover:bg-white/5"
          >
            Contact Danny
          </Link>
        </div>
      </div>
    </div>
  );
}

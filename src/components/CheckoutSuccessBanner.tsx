"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export function CheckoutSuccessBanner() {
  const params = useSearchParams();
  if (params.get("success") !== "true") return null;

  return (
    <div className="border-b border-blue-400/30 bg-blue-600 text-white">
      <div className="container mx-auto px-4 py-4 text-sm leading-relaxed md:px-6 md:text-base">
        Payment received. Danny will follow up at the email you used at checkout.{" "}
        <Link href="/contact" className="font-semibold underline">
          Contact Danny
        </Link>
      </div>
    </div>
  );
}

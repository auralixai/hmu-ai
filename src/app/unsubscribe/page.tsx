import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Unsubscribe",
  description:
    "Leave the hmu.ai Insider list by replying unsubscribe or by emailing hello@hmu.ai.",
  path: "/unsubscribe",
});

export default function Unsubscribe() {
  return (
    <div className="bg-black text-white">
      <article className="container mx-auto max-w-3xl px-4 py-20 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Unsubscribe</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-300">
          <p>The hmu.ai Insider is a weekly email.</p>
          <p>To unsubscribe, reply to any Insider email with the single word unsubscribe.</p>
          <p>
            You can also email{" "}
            <a className="text-blue-400 hover:text-blue-300" href="mailto:hello@hmu.ai?subject=Unsubscribe">
              hello@hmu.ai
            </a>{" "}
            with the subject Unsubscribe. Use the address you signed up with.
          </p>
          <p>
            If you also want notes from the contact form deleted, say so in that email.
          </p>
          <p className="text-base text-gray-400">
            This page is a placeholder. A separate email service may later add a one-click unsubscribe link. Until then, a reply or an email to hello@hmu.ai is how you leave the list.
          </p>
        </div>
      </article>
    </div>
  );
}

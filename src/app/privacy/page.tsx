import { DraftNotice } from "@/components/DraftNotice";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy policy",
  description:
    "Draft privacy policy for hmu.ai. Danny Torres collects contact details and Insider emails to reply and to send the weekly letter.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <div className="bg-black text-white">
      <article className="container mx-auto max-w-3xl px-4 py-20 md:px-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Privacy policy</h1>
        <div className="mt-6">
          <DraftNotice />
        </div>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            hmu.ai is operated by Danny Torres in Houston, Texas. Questions about this page go to{" "}
            <a className="text-blue-400 hover:text-blue-300" href="mailto:hello@hmu.ai">
              hello@hmu.ai
            </a>
            .
          </p>
          <section>
            <h2 className="text-2xl font-bold text-white">What this site collects</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Contact form: your name, email, optional company, message, and the time you sent it.</li>
              <li>Insider signup: your email address and the time you signed up.</li>
              <li>Form protection: the IP address of the request, kept briefly so the forms can refuse bursts of automated posts.</li>
              <li>Email you send to hello@hmu.ai, including whatever you put in that message.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Why</h2>
            <p className="mt-3">
              To reply to applications and messages, to send the weekly Insider email you asked for, and to limit spam on the forms. hmu.ai does not sell personal information.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Where it is stored</h2>
            <p className="mt-3">
              Form entries are stored in a Postgres database used by this site. Email you send to hello@hmu.ai is stored in that mailbox. Hosting and analytics providers also process technical visit data, including Vercel Analytics and Google Analytics (measurement ID G-J3J9NEEZBJ). Those tools may store a cookie or a similar identifier.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">How long</h2>
            <p className="mt-3">
              Contact and Insider records are kept until you ask for them to be deleted, or until they are no longer needed to answer you or to run the list. IP logs used for form protection are deleted after two days. Email hello@hmu.ai to ask for a copy or for deletion.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">The Insider list</h2>
            <p className="mt-3">
              You can leave the list by following the steps on the unsubscribe page. Reply to an Insider email with the word unsubscribe, or email hello@hmu.ai.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Who this is for</h2>
            <p className="mt-3">The site is written for businesses. It is not directed at children.</p>
          </section>
        </div>
      </article>
    </div>
  );
}

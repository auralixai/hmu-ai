import { InsiderForm } from "@/components/InsiderForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insider",
  description:
    "The hmu.ai Insider is a weekly email: hyper-technical breakdowns of autonomous sales pipelines. No fluff.",
  path: "/insider",
});

export default function Insider() {
  return (
    <div className="relative bg-black text-white">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-900/20 blur-[120px]" />
      <div className="container relative mx-auto max-w-3xl px-4 py-20 text-center md:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">Weekly email</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">hmu.ai Insider</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
          Weekly, hyper-technical breakdowns of autonomous sales pipelines. No fluff.
        </p>
        <div className="mt-10 text-left">
          <InsiderForm />
        </div>
      </div>
    </div>
  );
}

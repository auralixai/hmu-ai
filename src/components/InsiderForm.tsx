"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export function InsiderForm() {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, hp_field: hp }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(
          typeof data.error === "string"
            ? data.error
            : "We could not save your email. Try again, or email hello@hmu.ai.",
        );
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("We could not save your email. Try again, or email hello@hmu.ai.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-gray-800 bg-zinc-950 p-8 text-left md:p-12">
        <h2 className="text-2xl font-bold">You are on the list</h2>
        <p className="mt-3 text-gray-300">
          You are signed up for the weekly Insider: hyper-technical breakdowns of autonomous sales pipelines.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Unsubscribe any time from the{" "}
          <Link href="/unsubscribe" className="text-blue-400 hover:text-blue-300">
            unsubscribe page
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-3xl border border-gray-800 bg-zinc-950 p-8 text-left md:p-12">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="insider_hp">Leave this empty</label>
        <input
          id="insider_hp"
          name="hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(event) => setHp(event.target.value)}
        />
      </div>
      <h2 className="mb-6 text-2xl font-bold">Get the weekly email</h2>
      <div className="flex flex-col gap-4">
        <label htmlFor="insider-email" className="sr-only">
          Email
        </label>
        <input
          id="insider-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          autoComplete="email"
          maxLength={254}
          required
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "insider-error" : undefined}
          className="h-14 w-full rounded-xl border border-gray-800 bg-black px-6 text-lg outline-none focus:border-blue-500"
        />
        {status === "error" && (
          <p id="insider-error" role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white text-lg font-bold text-black hover:bg-gray-200 disabled:opacity-60"
        >
          {status === "loading" ? "Saving..." : "Get the Insider"}
          {status === "idle" && <ArrowRight className="h-5 w-5" />}
        </button>
      </div>
      <p className="mt-6 text-sm text-gray-500">
        By joining, you agree to the{" "}
        <Link href="/terms" className="text-gray-300 underline">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-gray-300 underline">
          privacy policy
        </Link>
        . Weekly email. Unsubscribe any time on the{" "}
        <Link href="/unsubscribe" className="text-gray-300 underline">
          unsubscribe page
        </Link>
        .
      </p>
    </form>
  );
}

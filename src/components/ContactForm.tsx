"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

function mailtoHref(name: string, email: string, company: string, message: string) {
  const body = [`Name: ${name}`, `Email: ${email}`, company ? `Company: ${company}` : "", "", message]
    .filter((line) => line !== "")
    .join("\n");
  return `mailto:hello@hmu.ai?subject=${encodeURIComponent("hmu.ai application")}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          hp_field: hp,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(
          typeof data.error === "string"
            ? data.error
            : "We could not store that message.",
        );
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("We could not store that message.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gray-800 bg-zinc-950 p-8" role="status">
        <h2 className="text-2xl font-bold text-white">Message received</h2>
        <p className="mt-3 text-gray-300">
          Danny will reply to {email}. If you do not hear back, write hello@hmu.ai directly.
        </p>
      </div>
    );
  }

  const fallback = mailtoHref(name, email, company, message);

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5 rounded-2xl border border-gray-800 bg-zinc-950 p-6 md:p-8">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="hp_field">Leave this empty</label>
        <input
          id="hp_field"
          name="hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(event) => setHp(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          required
          maxLength={120}
          className="w-full rounded-xl border border-gray-700 bg-black p-4 text-white outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          maxLength={254}
          className="w-full rounded-xl border border-gray-700 bg-black p-4 text-white outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label htmlFor="company" className="mb-2 block text-sm font-medium text-gray-300">
          Company <span className="text-gray-500">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          autoComplete="organization"
          maxLength={160}
          className="w-full rounded-xl border border-gray-700 bg-black p-4 text-white outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          maxLength={4000}
          placeholder="Where do bids, quotes, or follow-up get stuck?"
          className="w-full resize-y rounded-xl border border-gray-700 bg-black p-4 text-white outline-none focus:border-blue-500"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-300">
          {error}{" "}
          <a href={fallback} className="font-semibold text-white underline">
            Email this message instead
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-500 disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Send message"}
        {status !== "loading" && <ArrowRight className="h-5 w-5" />}
      </button>
      <p className="text-sm text-gray-500">
        Or email{" "}
        <a href="mailto:hello@hmu.ai" className="text-blue-400 hover:text-blue-300">
          hello@hmu.ai
        </a>
        .
      </p>
    </form>
  );
}

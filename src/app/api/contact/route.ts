import { NextResponse } from "next/server";
import {
  clientIp,
  honeypotTripped,
  parseEmail,
  parseText,
  readJson,
} from "@/lib/requests";
import { allowRequest, databaseConfigured, saveContact } from "@/lib/store";

export async function POST(request: Request) {
  const parsed = await readJson(request);
  if (!parsed.ok) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (honeypotTripped(parsed.body)) {
    return NextResponse.json({ ok: true });
  }

  const name = parseText(parsed.body.name, 1, 120);
  const email = parseEmail(parsed.body.email);
  const message = parseText(parsed.body.message, 1, 4000);
  const companyRaw = parsed.body.company;
  const company =
    typeof companyRaw === "string" && companyRaw.trim()
      ? parseText(companyRaw, 1, 160)
      : null;

  if (!name) {
    return NextResponse.json(
      { error: "Enter your name." },
      { status: 400 },
    );
  }
  if (!email) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (typeof companyRaw === "string" && companyRaw.trim() && !company) {
    return NextResponse.json(
      { error: "Company name is too long." },
      { status: 400 },
    );
  }
  if (!message) {
    return NextResponse.json(
      { error: "Enter a message." },
      { status: 400 },
    );
  }

  if (!databaseConfigured()) {
    return NextResponse.json(
      {
        error: "We could not store that message right now.",
      },
      { status: 503 },
    );
  }

  try {
    const allowed = await allowRequest(clientIp(request), "contact", 8, 60);
    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Too many messages from this network. Wait an hour, or email hello@hmu.ai.",
        },
        { status: 429 },
      );
    }
    await saveContact({ name, email, company, message });
    return NextResponse.json({ ok: true });
  } catch {
    console.error("contact save failed");
    return NextResponse.json(
      {
        error: "We could not store that message right now.",
      },
      { status: 500 },
    );
  }
}

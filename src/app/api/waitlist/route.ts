import { NextResponse } from "next/server";
import {
  clientIp,
  honeypotTripped,
  parseEmail,
  readJson,
} from "@/lib/requests";
import {
  allowRequest,
  databaseConfigured,
  saveInsiderEmail,
} from "@/lib/store";

export async function POST(request: Request) {
  const parsed = await readJson(request);
  if (!parsed.ok) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (honeypotTripped(parsed.body)) {
    return NextResponse.json({ ok: true });
  }

  const email = parseEmail(parsed.body.email);
  if (!email) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  if (!databaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "We could not save your email right now. Email hello@hmu.ai instead.",
      },
      { status: 503 },
    );
  }

  try {
    const allowed = await allowRequest(clientIp(request), "insider", 8, 60);
    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Too many attempts from this network. Wait an hour, or email hello@hmu.ai.",
        },
        { status: 429 },
      );
    }
    await saveInsiderEmail(email);
    return NextResponse.json({ ok: true });
  } catch {
    console.error("insider save failed");
    return NextResponse.json(
      {
        error:
          "We could not save your email right now. Email hello@hmu.ai instead.",
      },
      { status: 500 },
    );
  }
}

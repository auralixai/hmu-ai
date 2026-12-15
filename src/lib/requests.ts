const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

export function parseEmail(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const email = input.trim().toLowerCase();
  if (email.length < 6 || email.length > 254) return null;
  if (email.includes("..")) return null;
  if (!EMAIL_PATTERN.test(email)) return null;
  return email;
}

export function parseText(
  input: unknown,
  min: number,
  max: number,
): string | null {
  if (typeof input !== "string") return null;
  const value = input.replace(/\u0000/g, "").trim();
  if (value.length < min || value.length > max) return null;
  return value;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const raw =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  return raw.slice(0, 64);
}

export async function readJson(request: Request): Promise<
  { ok: true; body: Record<string, unknown> } | { ok: false }
> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return { ok: false };
  }
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return { ok: false };
    }
    return { ok: true, body: body as Record<string, unknown> };
  } catch {
    return { ok: false };
  }
}

export function honeypotTripped(body: Record<string, unknown>): boolean {
  const trap = body.hp_field;
  return typeof trap === "string" && trap.trim().length > 0;
}

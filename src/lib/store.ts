import { sql } from "@vercel/postgres";

export function databaseConfigured(): boolean {
  return Boolean(process.env.POSTGRES_URL);
}

export async function allowRequest(
  bucket: string,
  ip: string,
  limit: number,
  windowMinutes: number,
): Promise<boolean> {
  await sql`
    CREATE TABLE IF NOT EXISTS request_log (
      id SERIAL PRIMARY KEY,
      bucket VARCHAR(64) NOT NULL,
      ip VARCHAR(64) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await sql`DELETE FROM request_log WHERE created_at < NOW() - INTERVAL '2 days'`;

  const since = new Date(Date.now() - windowMinutes * 60 * 1000).toISOString();
  const recent = await sql`
    SELECT COUNT(*)::int AS count
    FROM request_log
    WHERE bucket = ${bucket}
      AND ip = ${ip}
      AND created_at > ${since}::timestamptz
  `;
  const count = Number(recent.rows[0]?.count ?? 0);
  if (count >= limit) return false;
  await sql`INSERT INTO request_log (bucket, ip) VALUES (${bucket}, ${ip})`;
  return true;
}

export async function saveInsiderEmail(email: string): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS waitlist_emails (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await sql`
    INSERT INTO waitlist_emails (email)
    VALUES (${email})
    ON CONFLICT (email) DO NOTHING;
  `;
}

export async function saveContact(entry: {
  name: string;
  email: string;
  company: string | null;
  message: string;
}): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(254) NOT NULL,
      company VARCHAR(160),
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await sql`
    INSERT INTO contact_submissions (name, email, company, message)
    VALUES (${entry.name}, ${entry.email}, ${entry.company}, ${entry.message});
  `;
}

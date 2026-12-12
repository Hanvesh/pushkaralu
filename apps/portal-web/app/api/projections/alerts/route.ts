import { NextResponse } from 'next/server';
import { Client } from 'pg';
import { auth } from '../../../../auth';

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const databaseUrl = process.env.PORTAL_DATABASE_URL;
  if (!databaseUrl) return NextResponse.json({ error: 'Portal projection database is not configured.' }, { status: 503 });
  const client = new Client({ connectionString: databaseUrl });
  try {
    await client.connect();
    const result = await client.query('SELECT alert_id, source_system, place_id, severity, status, summary, source_timestamp, freshness_seconds, confidence, deep_link, updated_at FROM current_alerts ORDER BY severity, updated_at DESC LIMIT 100');
    return NextResponse.json({ alerts: result.rows });
  } finally { await client.end(); }
}

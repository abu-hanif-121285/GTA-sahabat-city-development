import { db } from '@/db';
import { missions } from '@/db/schema';
export const dynamic='force-dynamic';
export async function GET() { try { const rows=await db.select().from(missions);return Response.json({missions:rows.map(r=>({id:r.id,enabled:r.enabled,data:r.data}))}); } catch { return Response.json({missions:[]}); } }

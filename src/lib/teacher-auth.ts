import { cookies } from 'next/headers';
import { db } from '@/db';
import { teacherAccounts, teacherSessions } from '@/db/schema';
import { eq, and, gt } from 'drizzle-orm';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
export function hashPassword(password:string) { const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(password,salt,64).toString('hex'); }
export function verifyPassword(password:string,hash:string) { const [salt,key]=hash.split(':');if(!salt||!key)return false;const actual=scryptSync(password,salt,64);const expected=Buffer.from(key,'hex');return actual.length===expected.length&&timingSafeEqual(actual,expected); }
export async function currentTeacher() { const token=(await cookies()).get('sahabat-teacher')?.value;if(!token)return null;const [session]=await db.select().from(teacherSessions).where(and(eq(teacherSessions.token,token),gt(teacherSessions.expiresAt,new Date())));if(!session)return null;const [teacher]=await db.select().from(teacherAccounts).where(eq(teacherAccounts.id,session.teacherId));return teacher||null; }

import { db } from '@/db';
import { gameRooms, roomMembers } from '@/db/schema';
import { and, eq, gt } from 'drizzle-orm';
export async function getRoom(code:string) { const [room]=await db.select().from(gameRooms).where(eq(gameRooms.code,code)); if(!room)return null;const members=await db.select().from(roomMembers).where(and(eq(roomMembers.roomCode,code),gt(roomMembers.lastSeen,new Date(Date.now()-90000))));return {...room,members:members.map(m=>({playerId:m.playerId,name:m.name,position:m.position,rotation:m.rotation,animation:m.animation,color:m.color,emote:m.emote||undefined}))}; }
export async function ensureDemo() { await db.insert(gameRooms).values({code:'SAHABAT',name:'Room Latihan Sahabat',host:'demo',activity:'Clean City Challenge'}).onConflictDoNothing(); }
export function validPosition(p:unknown):number[] { return Array.isArray(p)&&p.length===3&&p.every(n=>typeof n==='number'&&Number.isFinite(n)&&Math.abs(n)<=100)?p:[0,0,8]; }

import { createClient } from '@supabase/supabase-js';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase=url&&key?createClient(url,key):null;
export async function signInTeacher(email:string,password:string) { if(!supabase)return null; const {data,error}=await supabase.auth.signInWithPassword({email,password}); if(error)throw error; return data.session; }
export function subscribeRoom(code:string,onMessage:(payload:unknown)=>void) { if(!supabase)return null; return supabase.channel(`sahabat-${code}`).on('broadcast',{event:'player'},({payload})=>onMessage(payload)).subscribe(); }

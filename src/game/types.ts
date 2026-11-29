export type Vec3 = [number, number, number];
export type Panel = 'missions' | 'map' | 'inventory' | 'character' | 'settings' | 'multiplayer' | 'achievements' | 'pause' | 'help' | null;
export type Quality = 'LOW' | 'MEDIUM' | 'HIGH';
export type MissionKind = 'talk' | 'collect' | 'deliver' | 'clean' | 'learn';
export interface Mission { id: string; title: string; description: string; district: string; npc: string; kind: MissionKind; target: string; item?: string; amount: number; xp: number; coins: number; virtue: string; reflection: string; answers: string[]; correct: number; main: boolean; }
export interface NPC { id: string; name: string; role: string; position: Vec3; color: string; female?: boolean; greeting: string; }
export interface Item { id: string; name: string; description: string; icon: string; category: string; }
export interface PlayerState { id: string; name: string; gender: 'male' | 'female'; color: string; xp: number; coins: number; completed: string[]; inventory: Record<string, number>; activeMission: string; missionStep: number; collected: string[]; position: Vec3; settings: { quality: Quality; sound: boolean; sensitivity: number; camera: number; npcs: number }; }
export interface GameSnapshot { position: Vec3; rotation: number; moving: boolean; running: boolean; nearby: string | null; vehicle: boolean; marker: { x: number; y: number; visible: boolean } | null; hour?:number; weather?:string; }
export interface RoomMember { playerId: string; name: string; position: Vec3; rotation: number; animation: string; color: string; emote?: string; }
export interface RoomState { code: string; name: string; activity: string; host: string; members: RoomMember[]; progress: number; completed: boolean; }
export interface GameControls { forward: boolean; backward: boolean; left: boolean; right: boolean; jump: boolean; run: boolean; }

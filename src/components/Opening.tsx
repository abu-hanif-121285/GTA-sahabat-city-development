'use client';

import Image from 'next/image';
import { ArrowRight, Backpack, Bell, BookOpen, Coins, Compass, Gift, HelpCircle, Map, Menu, Play, Settings2, Sparkles, Star, Trophy, Users, UserRound, Hand, MoveUp, Footprints } from 'lucide-react';
import { MISSIONS, getNPC } from '@/game/data';
import type { PlayerState } from '@/game/types';

const MENU = [
  { id: 'play', label: 'Play', icon: Play, color: '#ffc949', action: 'play' },
  { id: 'multiplayer', label: 'Multiplayer', icon: Users, color: '#48a5f2', action: 'multiplayer' },
  { id: 'character', label: 'Karakter', icon: UserRound, color: '#a986ea', action: 'character' },
  { id: 'map', label: 'Peta Dunia', icon: Map, color: '#43bd84', action: 'map' },
  { id: 'missions', label: 'Misi & Cerita', icon: BookOpen, color: '#ec80b4', action: 'missions' },
  { id: 'achievements', label: 'Achievement', icon: Trophy, color: '#f1aa38', action: 'achievements' },
  { id: 'settings', label: 'Pengaturan', icon: Settings2, color: '#8499b4', action: 'settings' },
] as const;

function Portrait({ gender, size = 48 }: { gender: PlayerState['gender']; size?: number }) {
  return <Image src={gender === 'female' ? '/images/sahabat-girl.png' : '/images/sahabat-boy.png'} alt="Potret Sahabat" width={size} height={size} className="player-art-avatar" priority />;
}

function Profile({ state, variant = 'menu' }: { state: PlayerState; variant?: 'menu' | 'home' }) {
  return <div className={variant === 'home' ? 'home-avatar' : 'menu-profile'}>
    <Portrait gender={state.gender} size={variant === 'home' ? 54 : 48} />
    <div className="opening-profile-copy"><strong>{state.name === 'Sahabat' ? 'Sahabat Player' : state.name}<span>Lv. {Math.floor(state.xp / 300) + 1}</span></strong><div className="xp-track"><i style={{ width: `${Math.max(7, state.xp % 300 / 3)}%` }} /></div><small>XP {state.xp % 300} / 300</small></div>
  </div>;
}

function CoinsPill({ coins, className }: { coins: number; className: string }) {
  return <div className={className}><span className="coin-medal"><Coins size={18} /></span><strong>{coins}</strong><span className="coin-add">+</span></div>;
}

function LogoSkyline() {
  return <svg className="logo-skyline" viewBox="0 0 300 88" fill="none" aria-hidden="true">
    <path d="M48 79V46l9-7 9 7v33m8 0V31l8-8 8 8v48m11 0V54l9-7 9 7v25m29 0V28c0-20 17-23 28-2v53m28 0V47l8-7 9 7v32m11 0V35l8-8 8 8v44m10 0V49l8-6 8 6v30" fill="#173968" stroke="#fff0ba" strokeWidth="2" strokeLinejoin="round" />
    <path d="M139 28c0-15 11-26 24-26s24 11 24 26" fill="#ffca4f" stroke="#fff0bb" strokeWidth="3" />
    <path d="M163 2v-6m-4 3h8" stroke="#fff1c1" strokeWidth="3" strokeLinecap="round" />
    <path d="M27 79h250" stroke="#173968" strokeWidth="6" strokeLinecap="round" />
    <circle cx="60" cy="34" r="3" fill="#f8d66d" /><circle cx="84" cy="18" r="3" fill="#f8d66d" /><circle cx="226" cy="21" r="3" fill="#f8d66d" />
  </svg>;
}

export function MainMenu({ state, onAction, onHow }: { state: PlayerState; onAction: (action: string) => void; onHow: () => void }) {
  return <div className="menu-screen cinematic-menu">
    <div className="cinematic-menu-tint" aria-hidden="true" />
    <header className="menu-account">
      <Profile state={state} /><CoinsPill coins={state.coins} className="menu-coins" />
      <button className="menu-icon" aria-label="Lihat hadiah" onClick={() => onAction('achievements')}><Gift size={21} /><i className="menu-badge">!</i></button>
      <button className="menu-icon" aria-label="Buka panduan" onClick={onHow}><HelpCircle size={21} /></button>
      <button className="menu-icon" aria-label="Buka pengaturan" onClick={() => onAction('settings')}><Menu size={21} /></button>
    </header>
    <div className="menu-logo"><LogoSkyline /><h1><span className="logo-sahabat">SAHABAT</span><span className="logo-city">CITY</span></h1><span className="logo-ribbon">The Path of Akhlaq</span><p>Jelajahi kota, temukan teman, dan sebarkan kebaikan!</p></div>
    <nav className="menu-buttons" aria-label="Menu utama Sahabat City">{MENU.map(entry => <button key={entry.id} className={`menu-button ${entry.id === 'play' ? 'primary' : ''}`} style={{ backgroundColor: entry.color }} onClick={() => onAction(entry.action)}><entry.icon size={22} strokeWidth={2.8} fill={entry.id === 'play' ? '#fff2c9' : 'none'} /><span>{entry.label}</span><ArrowRight size={16} /></button>)}</nav>
    <div className="menu-story-chip"><Sparkles size={15} /><span>Petualangan kebaikan dimulai di sini!</span></div>
    <footer className="menu-footer"><span>Created by <strong>Wiyanto Abu Hanif</strong></span><span>Explore the World. Experience Kindness. Build Akhlaq.</span></footer>
  </div>;
}

export function HomePanel({ state, onClose, onAction }: { state: PlayerState; onClose: () => void; onAction: (action: string) => void }) {
  const mission = MISSIONS.find(m => m.id === state.activeMission && !state.completed.includes(m.id)) || MISSIONS.find(m => !state.completed.includes(m.id)) || MISSIONS[0];
  const isMasjid = mission.id === 'masjid-bersih';
  const collected = state.collected.filter(id => id.startsWith(mission.id)).length;
  const steps = isMasjid
    ? [{ label: 'Ambil sapu di dekat masjid', done: (state.inventory.broom || 0) > 0 || state.missionStep >= 2 }, { label: `Bersihkan halaman masjid (${collected}/3)`, done: collected >= 3 }, { label: 'Kembalikan sapu ke Pak Rahman', done: state.completed.includes(mission.id) }]
    : [{ label: `Temui ${getNPC(mission.npc).name}`, done: state.missionStep >= 1 }, { label: mission.target, done: state.missionStep >= 2 }, { label: 'Selesaikan misi & refleksi', done: state.completed.includes(mission.id) }];
  return <div className="home-screen cinematic-home">
    <div className="home-scene" aria-hidden="true" /><div className="home-lightwash" aria-hidden="true" />
    <header className="home-top"><Profile state={state} variant="home" /><CoinsPill coins={state.coins} className="home-coin" /><div className="home-icons"><button onClick={() => onAction('achievements')} aria-label="Pencapaian"><Gift size={21} /></button><button onClick={() => onAction('missions')} aria-label="Misi"><Bell size={21} /><span className="dot-notif" /></button><button onClick={() => onAction('settings')} aria-label="Pengaturan"><Menu size={21} /></button></div><button className="home-minimap" onClick={() => onAction('map')} aria-label="Buka peta kota"><svg viewBox="0 0 100 80" aria-hidden="true"><rect width="100" height="80" fill="#a2c988"/><path d="M0 36H100M0 58H100M25 0V80M50 0V80M75 0V80" stroke="#f8f4d8" strokeWidth="7"/><path d="M0 36H100M0 58H100M25 0V80M50 0V80M75 0V80" stroke="#849896" strokeWidth="3"/><rect x="55" y="7" width="19" height="16" rx="2" fill="#efd0a1"/><circle cx="64" cy="15" r="6" fill="#e8bf55"/><rect x="29" y="60" width="15" height="13" fill="#8cac6c"/><circle cx="36" cy="68" r="4" fill="#79bac2"/><path d="M48 42 L52 54 L46 51 L54 51 Z" fill="#34966b" stroke="#fff" strokeWidth="1.5"/></svg><span>N</span></button></header>
    <aside className="home-quest"><h3><span className="quest-h">!</span> MISI UTAMA</h3><strong>{mission.title}</strong><p className="home-quest-intro">{isMasjid ? 'Bantu Pak Rahman merawat rumah ibadah kita.' : mission.description}</p>{steps.map((step, index) => <div key={index} className={`quest-step ${step.done ? 'is-complete' : ''}`}><i>{step.done ? '✓' : ''}</i><span>{step.label}</span></div>)}<button onClick={() => onAction('missions')}>Lihat jurnal misi <ArrowRight size={14} /></button></aside>
    <button className="home-joystick" onClick={() => onAction('play')} aria-label="Masuk ke game untuk bergerak"><div><Compass size={27} /></div></button>
    <div className="home-actions"><button onClick={() => onAction('play')} aria-label="Mulai dan berlari"><Footprints size={24} /></button><button onClick={() => onAction('inventory')} aria-label="Buka tas"><Backpack size={24} /></button><button onClick={() => onAction('play')} aria-label="Mulai dan berinteraksi"><Hand size={24} /></button><button onClick={() => onAction('play')} aria-label="Mulai dan melompat"><MoveUp size={24} /></button></div>
    <button className="home-play" onClick={() => onAction('play')}><Play size={18} fill="currentColor" /> Mulai bermain <ArrowRight size={15} /></button>
    <div className="home-bag-tip"><Star size={15} /><span>Assalamu’alaikum! Ada kebaikan yang menunggumu di kota.</span></div>
    <footer className="home-footer"><span>Created by <strong>Wiyanto Abu Hanif</strong></span><button onClick={onClose}><ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> Kembali ke menu</button></footer>
  </div>;
}

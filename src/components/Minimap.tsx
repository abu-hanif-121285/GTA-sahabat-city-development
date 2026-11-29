'use client';

import { Compass, Maximize2 } from 'lucide-react';
import { LOCATIONS, getLocation, getMission } from '@/game/data';
import type { Vec3 } from '@/game/types';

interface MinimapProps {
  position: Vec3;
  mission: string;
  onOpen?: () => void;
  large?: boolean;
  zoom?: number;
  onTravel?: (id: string) => void;
}

export function Minimap({ position, mission, onOpen, large = false, zoom = 1, onTravel }: MinimapProps) {
  const currentMission = getMission(mission);
  const missionLocation = getLocation(currentMission.district);
  const point = (v: Vec3) => {
    const scale = large ? 1.5 : .88;
    return [Math.max(8, Math.min(192, 100 + v[0] * scale)), Math.max(8, Math.min(192, 100 + v[2] * scale))];
  };
  const [px, py] = point(position);
  const [qx, qy] = point(missionLocation.position);

  return <div className={large ? 'city-map large illustrated-map' : 'city-map'}>
    <svg viewBox="0 0 200 200" style={{ transform: `scale(${zoom})` }} aria-label="Peta interaktif Sahabat City">
      {large ? <image href="/images/sahabat-city-map.png" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid slice" /> : <>
        <rect width="200" height="200" fill="#93b97f" />
        <path d="M0 100H200M100 0V200M53 0V200M147 0V200M0 53H200M0 147H200" stroke="#e5d8b7" strokeWidth="13" />
        <path d="M0 100H200M100 0V200M53 0V200M147 0V200M0 53H200M0 147H200" stroke="#72868a" strokeWidth="9" />
        <path d="M0 100H200M100 0V200M53 0V200M147 0V200M0 53H200M0 147H200" stroke="#e4e4ce" strokeWidth=".8" strokeDasharray="4 4" />
        <rect x="87" y="78" width="26" height="18" rx="3" fill="#e9d9b3" />
        <rect x="66" y="64" width="24" height="18" rx="2" fill="#e9e4c6" />
        <circle cx="78" cy="73" r="7" fill="#388b70" /><circle cx="78" cy="73" r="4" fill="#65b08b" />
        <rect x="116" y="64" width="25" height="17" rx="2" fill="#e8b374" />
        <rect x="116" y="64" width="25" height="4" fill="#bd7655" />
        <rect x="63" y="121" width="30" height="18" rx="3" fill="#e5c69a" />
        <path d="M63 124H93M63 130H93M63 136H93" stroke="#d78367" strokeWidth="3" />
        <rect x="115" y="116" width="29" height="27" rx="5" fill="#78a95e" /><circle cx="130" cy="130" r="7" fill="#8fcdcf" />
        <rect x="33" y="99" width="16" height="16" rx="2" fill="#e8eee0" /><path d="M41 102V112M36 107H46" stroke="#db7768" strokeWidth="3" />
        <rect x="149" y="42" width="18" height="13" fill="#e1b6a8" /><rect x="149" y="140" width="18" height="13" fill="#b9c8a4" />
        {[[20,30],[30,60],[20,150],[160,80],[160,115],[175,160],[70,170],[115,180],[180,25],[35,180]].map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="5" fill="#5a9258" /><circle cx={x-2} cy={y-2} r="4" fill="#72a765" /></g>)}
      </>}
      {large && LOCATIONS.map(location => {
        const [x, y] = point(location.position);
        const labelWidth = Math.max(34, location.name.length * 3.2 + 9);
        return <g key={location.id} onClick={() => onTravel?.(location.id)} className="map-location" role="button" tabIndex={0} onKeyDown={event => event.key === 'Enter' && onTravel?.(location.id)} aria-label={`Pergi ke ${location.name}`}>
          <circle cx={x} cy={y} r="5.5" fill={location.color} stroke="#fff8df" strokeWidth="2" />
          <circle cx={x} cy={y} r="1.7" fill="#fff8df" />
          <rect x={x - labelWidth / 2} y={y - 17} width={labelWidth} height="9" rx="4.5" fill="#fff9e8" stroke="#5c8d65" strokeWidth=".7" />
          <text x={x} y={y - 10.6} textAnchor="middle" fontSize="5.2" fill="#204b38" fontWeight="800">{location.name}</text>
        </g>;
      })}
      <circle cx={qx} cy={qy} r="6.4" fill="#ffd067" stroke="#fff6d3" strokeWidth="2" />
      <text x={qx} y={qy + 2.7} textAnchor="middle" fontSize="7" fill="#674716" fontWeight="bold">!</text>
      <circle cx={px} cy={py} r="8" fill="#ffffff88" />
      <path d={`M${px} ${py-5}L${px+4} ${py+4}L${px} ${py+2}L${px-4} ${py+4}Z`} fill="#fff9dc" stroke="#216c58" strokeWidth="1.5" />
    </svg>
    {!large && <><span className="map-north">N</span><button className="map-expand" onClick={onOpen} aria-label="Buka peta"><Maximize2 size={14} /></button><div className="map-caption"><Compass size={12} /><span>Pusat Kota</span><span className="safe-dot" /></div></>}
  </div>;
}

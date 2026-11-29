import type { PlayerState } from './types';
import { defaultPlayerName, resolvePlayerName, savedPlayerName } from './playerNames';

const KEY = 'sahabat-city-save-v1';
const NAME_FORMAT_VERSION = 1;

type StoredPlayer = Partial<PlayerState> & { nameFormatVersion?: number };

export function initialState(): PlayerState {
  return {
    id: '',
    name: defaultPlayerName('male'),
    gender: 'male',
    color: '#36a99b',
    xp: 0,
    coins: 150,
    completed: [],
    inventory: { water: 1, book: 1, badge: 1 },
    activeMission: 'masjid-bersih',
    missionStep: 0,
    collected: [],
    position: [0, 0, 8],
    settings: { quality: 'HIGH', sound: true, sensitivity: 1, camera: 1, npcs: 8 },
  };
}

export function loadState(): PlayerState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw) as StoredPlayer;
      const gender = data.gender === 'female' ? 'female' : 'male';
      const name = data.nameFormatVersion === NAME_FORMAT_VERSION
        ? resolvePlayerName(data.name, gender)
        : savedPlayerName(data.name, gender);
      return {
        ...initialState(),
        ...data,
        gender,
        name,
        id: data.id || crypto.randomUUID(),
        settings: { ...initialState().settings, ...data.settings },
      };
    }
  } catch {}
  return { ...initialState(), id: crypto.randomUUID() };
}

export function saveState(state: PlayerState) {
  const data = { ...state, nameFormatVersion: NAME_FORMAT_VERSION };
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  if (typeof indexedDB !== 'undefined') {
    const request = indexedDB.open('sahabat-city', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('saves');
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction('saves', 'readwrite');
      transaction.objectStore('saves').put(data, 'player');
      transaction.oncomplete = () => database.close();
    };
  }
}

export async function syncProfile(state: PlayerState) {
  try {
    await fetch('/api/game', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: state.id, name: state.name, gender: state.gender, color: state.color, xp: state.xp, coins: state.coins, completed: state.completed, inventory: state.inventory, position: state.position }),
    });
  } catch {}
}

import type { PlayerState } from './types';

export type PlayerGender = PlayerState['gender'];

const DEFAULT_PLAYER_NAMES: Record<PlayerGender, string> = {
  male: 'Hanif',
  female: 'Arsya',
};

/** The suggested name for a new character, not a restriction on custom names. */
export function defaultPlayerName(gender: PlayerGender): string {
  return DEFAULT_PLAYER_NAMES[gender];
}

/** Use the gender-specific default only when a name was not provided. */
export function resolvePlayerName(name: unknown, gender: PlayerGender): string {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  return trimmed || defaultPlayerName(gender);
}

/** Upgrade saves that still carry the old generic default without losing progress. */
export function savedPlayerName(name: unknown, gender: PlayerGender): string {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  if (!trimmed || ['sahabat', 'sahabat player', 'sahabat_player'].includes(trimmed.toLowerCase())) {
    return defaultPlayerName(gender);
  }
  return trimmed;
}

/** Change a suggested name with the character, but keep a name typed by the player. */
export function nameAfterGenderChange(name: string, from: PlayerGender, to: PlayerGender): string {
  const trimmed = name.trim();
  if (!trimmed || trimmed.toLowerCase() === defaultPlayerName(from).toLowerCase()) {
    return defaultPlayerName(to);
  }
  return name;
}

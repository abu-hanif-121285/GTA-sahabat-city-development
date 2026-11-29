import assert from 'node:assert/strict';
import { defaultPlayerName, nameAfterGenderChange, resolvePlayerName, savedPlayerName } from '../src/game/playerNames.ts';

assert.equal(defaultPlayerName('male'), 'Hanif');
assert.equal(defaultPlayerName('female'), 'Arsya');
assert.equal(nameAfterGenderChange('Hanif', 'male', 'female'), 'Arsya');
assert.equal(nameAfterGenderChange('Arsya', 'female', 'male'), 'Hanif');
assert.equal(nameAfterGenderChange(' hanif ', 'male', 'female'), 'Arsya');
assert.equal(nameAfterGenderChange('Sahabat', 'male', 'female'), 'Sahabat');
assert.equal(nameAfterGenderChange('', 'female', 'male'), 'Hanif');
assert.equal(nameAfterGenderChange('Aulia', 'male', 'female'), 'Aulia');
assert.equal(nameAfterGenderChange('Faris', 'female', 'male'), 'Faris');
assert.equal(resolvePlayerName('  ', 'female'), 'Arsya');
assert.equal(resolvePlayerName(undefined, 'male'), 'Hanif');
assert.equal(resolvePlayerName('  Aulia  ', 'female'), 'Aulia');
assert.equal(savedPlayerName('Sahabat', 'male'), 'Hanif');
assert.equal(savedPlayerName('Sahabat', 'female'), 'Arsya');
assert.equal(savedPlayerName('Sahabat Player', 'female'), 'Arsya');
assert.equal(savedPlayerName('Nadia', 'female'), 'Nadia');

console.log('PASS: nama bawaan Hanif/Arsya, pergantian karakter, nama khusus, dan progres lama');

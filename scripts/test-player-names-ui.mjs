import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_URL || 'http://localhost:3000';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));

async function openCharacter(target) {
  await target.locator('.menu-button').filter({ hasText: 'Karakter' }).click();
  await target.getByLabel('Nama panggilan').waitFor({ state: 'visible' });
}
async function choose(target, gender) {
  await target.locator('.choice-row button').filter({ hasText: gender === 'female' ? 'Sahabat Perempuan' : 'Sahabat Laki-laki' }).click();
}
async function save(target) {
  await target.locator('.game-panel .primary-button').filter({ hasText: 'Simpan karakter' }).click();
  await target.locator('.game-panel').waitFor({ state: 'hidden' });
}

await page.goto(base, { waitUntil: 'networkidle' });
await openCharacter(page);
const nameInput = page.getByLabel('Nama panggilan');
await nameInput.waitFor({ state: 'visible' });
assert.equal(await nameInput.inputValue(), 'Hanif');
await choose(page, 'female');
assert.equal(await nameInput.inputValue(), 'Arsya');
await choose(page, 'male');
assert.equal(await nameInput.inputValue(), 'Hanif');
await choose(page, 'female');
await save(page);
await page.waitForFunction(() => JSON.parse(localStorage.getItem('sahabat-city-save-v1') || '{}').name === 'Arsya');
let saved = await page.evaluate(() => JSON.parse(localStorage.getItem('sahabat-city-save-v1') || '{}'));
assert.equal(saved.gender, 'female');
assert.equal(saved.name, 'Arsya');
assert.match(await page.locator('.home-avatar .opening-profile-copy').innerText(), /Arsya/);

await page.reload({ waitUntil: 'networkidle' });
await openCharacter(page);
await page.waitForFunction(() => document.querySelector('input[placeholder="Arsya"]')?.value === 'Arsya');
assert.equal(await nameInput.inputValue(), 'Arsya');
assert.equal(await page.locator('.choice-row button').filter({ hasText: 'Sahabat Perempuan' }).getAttribute('aria-pressed'), 'true');
await choose(page, 'male');
assert.equal(await nameInput.inputValue(), 'Hanif');
await nameInput.fill('Faris');
await choose(page, 'female');
assert.equal(await nameInput.inputValue(), 'Faris');
await save(page);
saved = await page.evaluate(() => JSON.parse(localStorage.getItem('sahabat-city-save-v1') || '{}'));
assert.equal(saved.name, 'Faris');
assert.equal(saved.gender, 'female');
await page.reload({ waitUntil: 'networkidle' });
await openCharacter(page);
await page.waitForFunction(() => document.querySelector('input[placeholder="Arsya"]')?.value === 'Faris');
await nameInput.fill('Sahabat');
await choose(page, 'male');
assert.equal(await nameInput.inputValue(), 'Sahabat');
await save(page);
saved = await page.evaluate(() => JSON.parse(localStorage.getItem('sahabat-city-save-v1') || '{}'));
assert.equal(saved.name, 'Sahabat');
assert.equal(saved.nameFormatVersion, 1);
await page.reload({ waitUntil: 'networkidle' });
await openCharacter(page);
await page.waitForFunction(() => document.querySelector('input[placeholder="Hanif"]')?.value === 'Sahabat');
assert.equal(await nameInput.inputValue(), 'Sahabat');
await page.locator('.game-panel .close-button').click();
await page.locator('.home-icons button[aria-label="Pengaturan"]').click();
await page.locator('.game-panel .close-button').click();
assert.deepEqual(errors, []);
await context.close();
console.log('PASS: formulir nama Hanif/Arsya, simpan/reload, dan nama khusus di browser');

const legacy = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const legacyPage = await legacy.newPage();
await legacyPage.addInitScript(() => {
  if (!localStorage.getItem('sahabat-city-save-v1')) {
    localStorage.setItem('sahabat-city-save-v1', JSON.stringify({ id: 'legacy-player-123456', name: 'Sahabat', gender: 'female', xp: 120, completed: ['teman-baru'] }));
  }
});
await legacyPage.goto(base, { waitUntil: 'networkidle' });
await openCharacter(legacyPage);
await legacyPage.waitForFunction(() => document.querySelector('input[placeholder="Arsya"]')?.value === 'Arsya');
assert.equal(await legacyPage.getByLabel('Nama panggilan').inputValue(), 'Arsya');
const legacySave = await legacyPage.evaluate(() => JSON.parse(localStorage.getItem('sahabat-city-save-v1') || '{}'));
assert.equal(legacySave.name, 'Arsya');
assert.equal(legacySave.xp, 120);
assert.deepEqual(legacySave.completed, ['teman-baru']);
await legacy.close();
await browser.close();
console.log('PASS: progres lama tetap aman dan nama bawaan diperbarui');

for (const [gender, expected] of [['male', 'Hanif'], ['female', 'Arsya']]) {
  const id = crypto.randomUUID();
  const response = await fetch(`${base}/api/game`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, name: '', gender, completed: [], inventory: {}, position: [0, 0, 8] }) });
  assert.equal(response.status, 200, `Gagal menyimpan profil ${gender}`);
  const profileResponse = await fetch(`${base}/api/game?id=${id}`);
  const profile = await profileResponse.json();
  assert.equal(profile.profile.name, expected);
}
console.log('PASS: nama bawaan profil online sesuai gender');

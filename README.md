# SAHABAT CITY — The Path of Akhlaq

A playable, child-safe 3D Islamic educational adventure built with Next.js App Router, Three.js, PostgreSQL, and Drizzle ORM.

## Play

Open `/`. The 3D city starts immediately. Use WASD / arrow keys to move, SHIFT to run, SPACE to jump, E to interact or mount the bicycle, F to collect items, M for the map, I for inventory, and ESC to pause. Drag to orbit the camera and scroll to zoom. Touch controls appear on mobile.

Start with **Masjid Bersih**: speak to Pak Rahman, accept the mission, collect three glowing trash objects in front of the mosque, return to him, and answer the reflection. Rewards, inventory, character customization, and progress save locally in IndexedDB and localStorage, with PostgreSQL synchronization when online.

## Features

- Procedural open-world city with mosque, school, market, park, homes, hospital, orphanage, and community hall.
- Collision-aware movement, third-person camera, animated GLB character rigs, 12 interactive NPCs, bicycle, and dynamic lighting/weather.
- 30 main missions and 50 distinct side missions, inventory, XP, kindness coins, achievements, and educational reflections.
- Mission **Teman Baru** adapts to the player's gender: girls meet Kak Aisyah, boys meet Kak Arif. The quest marker, journal, dialogue, and in-world NPC all switch together.
- Interactive map, fast travel, character customization, quality settings, and mobile multitouch controls.
- Real PostgreSQL-backed multiplayer rooms for 2–8 players, private codes, position synchronization, emotes, report/block controls, and server-validated cooperative contributions.
- Authenticated teacher dashboard, student activity reports, mission availability controls, custom missions, and verified learning materials.
- Offline support for loaded assets via service worker.

## Multiplayer

Open **Teman** in the right toolbar. Create a private room or join **SAHABAT**, the demo room. Share the code with another browser/device. Players synchronize positions every second. The cooperative challenge requires eight contributions at Taman Kebaikan, with at most four contributions per player, so at least two players must cooperate. The server validates location and contribution cooldowns.

## Teacher dashboard

Open `/teacher` or use the pause menu. Demo credentials: `guru@sahabat.city` / `sahabat123`. Set `TEACHER_EMAIL` and `TEACHER_PASSWORD` in the environment for a production teacher account. Sessions use random HTTP-only cookies and password hashes. No service-role keys are exposed to the browser.

## Optional Supabase

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to enable the optional Supabase client. The local PostgreSQL room service remains available without external credentials. Supabase authentication and realtime helpers are in `src/services/supabase.ts`.

## Development

- `npm run dev`
- `npx drizzle-kit push`
- `npm run build`
- `node --experimental-strip-types scripts/test-data.mjs`
- `node scripts/test-game.mjs` (requires a running preview and Playwright Chromium)
- `node --experimental-strip-types scripts/generate-models.mjs` regenerates the GLB rigs.

## Educational principles

XP measures learning activities, not faith or moral ranking. No real-money purchases, loot boxes, violence, open chat, or advertising. Materials cite QS. Al-Ma’idah 5:2, HR. Al-Bukhari 13 / Muslim 45, and HR. Muslim 223.

Created by **Wiyanto Abu Hanif**.

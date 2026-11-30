// src/data/playgroundUnits.js
//
// The 12 Science Playground units (Explorers, ages 6–8).
//
// free:  true  → anyone can play it (the free preview)
// built: false → shows "Coming soon" instead of a Play button
//
// When a unit's game is ready, change its `built` to true.

import unit1 from '../assets/images/playground/unit-1.webp';
import unit2 from '../assets/images/playground/unit-2.webp';
import unit3 from '../assets/images/playground/unit-3.webp';
import unit4 from '../assets/images/playground/unit-4.webp';
import unit5 from '../assets/images/playground/unit-5.webp';
import unit6 from '../assets/images/playground/unit-6.webp';
import unit7 from '../assets/images/playground/unit-7.webp';
import unit8 from '../assets/images/playground/unit-8.webp';
import unit9 from '../assets/images/playground/unit-9.webp';
import unit10 from '../assets/images/playground/unit-10.webp';
import unit11 from '../assets/images/playground/unit-11.webp';
import unit12 from '../assets/images/playground/unit-12.webp';

export const PLAYGROUND_GAME_SRC = '/simulations/science-playground.html';

// ─── MEMBERSHIP LOCKS ──────────────────────────────────────────────────────
// true  = Units 2–12 show as members-only (the launch setting)
// false = every built unit is open (handy while you're testing)
export const LOCKS_ON = true;

// Who is looking at the page. Until Firebase login is connected, everyone
// is a 'visitor'. On Wednesday/Friday this will come from the child's
// Firebase membership instead: 'visitor' | 'free' | 'active' | 'expired'.
export const getMembership = () => 'visitor';

// The single place that decides whether a unit can be played.
// IMPORTANT: this only controls the buttons. Real protection comes from
// Firestore rules once Firebase is connected.
export const canPlayUnit = (unit, membership) => {
  if (!unit.built) return false;
  if (!LOCKS_ON || unit.free) return true;
  return membership === 'active';
};
// ────────────────────────────────────────────────────────────────────────────

export const UNITS = [
  { n: 1, title: 'Me and My Senses', image: unit1, missions: 6, free: true, built: true },
  { n: 2, title: 'Living and Non-living Things', image: unit2, missions: 6, built: true },
  { n: 3, title: 'Plants', image: unit3, missions: 6, built: true },
  { n: 4, title: 'Animals and Habitats', image: unit4, missions: 6, built: false },
  { n: 5, title: 'Materials', image: unit5, missions: 6, built: false },
  { n: 6, title: 'Push, Pull and Magnets', image: unit6, missions: 6, built: false },
  { n: 7, title: 'Light and Shadows', image: unit7, missions: 6, built: false },
  { n: 8, title: 'Sound', image: unit8, missions: 6, built: false },
  { n: 9, title: 'Weather and Seasons', image: unit9, missions: 6, built: false },
  { n: 10, title: 'Water', image: unit10, missions: 6, built: false },
  { n: 11, title: 'Earth, Sun, Moon and Stars', image: unit11, missions: 6, built: false },
  { n: 12, title: 'Little Engineers', image: unit12, missions: 6, built: false },
];

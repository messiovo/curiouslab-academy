// src/data/labUnits.js
//
// The 12 Virtual Science Lab units (Discoverers, ages 9–11).
//
// free:  true → anyone can open it (the free taster)
// path:  the route of the lab. Leave as null until the lab is built;
//        it then shows "Coming soon".

import unit1 from '../assets/images/virtual-lab/unit-1.webp';
import unit2 from '../assets/images/virtual-lab/unit-2.webp';
import unit3 from '../assets/images/virtual-lab/unit-3.webp';

// ─── MEMBERSHIP LOCKS ──────────────────────────────────────────────────────
// true  = only the free unit opens for non-members (launch setting)
// false = every built lab is open (handy while you're testing)
export const LAB_LOCKS_ON = true;

// Until Firebase login is connected, everyone is a 'visitor'.
// On Wednesday/Friday this will read the child's membership from Firebase:
// 'visitor' | 'free' | 'active' | 'expired'
export const getLabMembership = () => 'visitor';

export const canOpenLab = (unit, membership) => {
  if (!unit.path) return false;
  if (!LAB_LOCKS_ON || unit.free) return true;
  return membership === 'active';
};
// ────────────────────────────────────────────────────────────────────────────

// icon: name of a lucide-react icon used for "Coming soon" cards
export const LAB_UNITS = [
  { n: 1, title: 'Living Things and Cells', lab: 'Virtual Microscope', path: '/virtual-science-lab/microscope', image: unit1, free: true,
    desc: 'Focus, zoom and explore real specimens like onion skin and cheek cells.' },
  { n: 2, title: 'The Human Body', lab: 'Heart Rate Lab', path: '/virtual-science-lab/heart-rate', image: unit2,
    desc: 'Predict, count pulses, compare activities and graph your results.' },
  { n: 3, title: 'Ecosystems and Food Webs', lab: 'Food Web Lab', path: '/virtual-science-lab/food-web', image: unit3,
    desc: 'Build a Nigerian savanna and a woodland food web, then see what changes.' },
  { n: 4, title: 'Plants and Photosynthesis', path: null, icon: 'Leaf', desc: 'How plants make food, and a fair test you plan yourself.' },
  { n: 5, title: 'States of Matter', path: null, icon: 'Droplets', desc: 'Solids, liquids and gases, and the ice-melting race.' },
  { n: 6, title: 'Mixtures and Separation', path: null, icon: 'Filter', desc: 'Dissolve, sieve and filter, and build a clean-water filter.' },
  { n: 7, title: 'Forces and Motion', path: null, icon: 'MoveRight', desc: 'Gravity, friction and the parachute drop test.' },
  { n: 8, title: 'Energy and Simple Machines', path: null, icon: 'Cog', desc: 'Levers, pulleys and ramps that make work easier.' },
  { n: 9, title: 'Electricity and Circuits', path: null, icon: 'Zap', desc: 'Complete circuits, conductors and insulators.' },
  { n: 10, title: 'Light and Sound', path: null, icon: 'Sun', desc: 'Reflection, refraction and building a periscope.' },
  { n: 11, title: 'Earth Systems', path: null, icon: 'Globe', desc: 'Layers of the Earth, rocks, soil and weather.' },
  { n: 12, title: 'Space and Science Fair', path: null, icon: 'Rocket', desc: 'The solar system, then plan your own investigation.' },
];

// Find a unit by its route (used by RequireLabAccess)
export const unitForPath = (path) => LAB_UNITS.find((u) => u.path === path);

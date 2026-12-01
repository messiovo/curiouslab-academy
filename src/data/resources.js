// src/data/resources.js   (replaces resources.jsx)
//
// ─── HOW TO ADD A WORKSHEET ─────────────────────────────────────────────────
// 1. Put the PDF in  public/worksheets/
// 2. Copy one { ... } block below, paste it, and change the details.
//    • category: 'math', 'abacus' or 'science'
//    • videoUrl: the matching CuriousLab TV episode (copy from youtubeVideos.js),
//      or '' if there isn't one. Its YouTube thumbnail appears on the card.
//    • practiseOnline: a dashboard page to practise the same skill, or ''.
// ────────────────────────────────────────────────────────────────────────────

export const RESOURCE_CATEGORIES = [
  { id: 'math', label: 'Math Challenges' },
  { id: 'abacus', label: 'Abacus Practice' },
  { id: 'science', label: 'Science' }, // no worksheets yet → shows "Soon"
];

const resources = [
  {
    id: 'number-friends',
    title: 'Number Friends Worksheet Pack',
    subtitle: 'Friends of 3–10',
    category: 'math',
    description: 'Make number bonds fun! Practise number friends from 3 to 10 with colourful puzzles and matching activities.',
    ages: '5–8',
    downloadLink: '/worksheets/number-friends-3-10.pdf',
    videoUrl: 'https://youtu.be/QzuOAbVqsOs', // Ep. 2 · Number Bonds
    videoLabel: 'Ep. 2 · Number Bonds',
    practiseOnline: '',
    keywords: 'number bonds, friends of 10, pairs, adding, matching, puzzles',
  },
  {
    id: 'break-it-apart',
    title: 'Break-It-Apart Worksheet',
    subtitle: 'Number Town Mission',
    category: 'math',
    description: 'Break numbers into tens and ones, add the parts, then put them back together. Includes a worked example and 6 practice cases.',
    ages: '5–8',
    downloadLink: '/worksheets/break-it-apart.pdf',
    videoUrl: 'https://youtu.be/C224MGOpciM', // Ep. 3 · 2-Digit Addition
    videoLabel: 'Ep. 3 · 2-Digit Addition',
    practiseOnline: '',
    keywords: 'place value, tens, ones, 2-digit addition, partitioning, break apart, mystery',
  },
  {
    id: 'spillover-worksheet',
    title: 'Spillover Worksheet',
    subtitle: 'Number Town Mission: Regrouping',
    category: 'math',
    description: 'Practise two-digit addition with regrouping: when the ones spill over, swap ten ones for one ten.',
    ages: '5–8',
    downloadLink: '/worksheets/spillover-worksheet.pdf',
    videoUrl: 'https://youtu.be/beSav7mw4CU', // Ep. 4 · Catch the Spillover
    videoLabel: 'Ep. 4 · Catch the Spillover',
    practiseOnline: '',
    keywords: 'regrouping, carrying, 2-digit addition, tens, ones, spillover, exchange',
  },
  {
    id: 'abacus',
    title: 'One-Column Abacus: No Friends',
    subtitle: '10 practice questions',
    category: 'abacus',
    description: '10 one-column addition and subtraction questions, no friends needed. From our summer abacus class.',
    ages: '5+',
    downloadLink: '/worksheets/free-abacus-practice.pdf',
    videoUrl: '',
    videoLabel: '',
    practiseOnline: '/abacus/1-column-no-friends',
    keywords: 'abacus, one column, no friends, no complement, addition, subtraction, beads',
  },
];

// Abacus Learning Dashboard levels shown under "Practise online"
export const ABACUS_LEVELS = [
  { label: 'Level 1', title: 'Place Value', text: 'Show numbers from 1 to 999,999 on the abacus.', path: '/abacus/place-value' },
  {
    label: 'Level 2 · Goes with the worksheet',
    title: '1 Column (No Friends)',
    text: 'Add and subtract in one column, the same skill as the free 10 questions.',
    path: '/abacus/1-column-no-friends',
  },
  { label: 'Coming soon', title: '1 Column (Small Friends)', text: 'Use the friends of 5 to add and subtract faster.', path: null },
];

export default resources;

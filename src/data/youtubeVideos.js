// src/data/youtubeVideos.js
//
// ─── HOW TO ADD A NEW VIDEO ─────────────────────────────────────────────────
// 1. Copy one { ... } block below.
// 2. Paste it at the TOP of the VIDEOS list (newest first).
// 3. Change the url, title, category, description, duration and keywords.
// That's it. The thumbnail comes from YouTube automatically, and the
// category filters, search and "Soon" labels update by themselves.
// ────────────────────────────────────────────────────────────────────────────

// Your YouTube channel (used by the Subscribe buttons)
export const CHANNEL_URL = 'https://www.youtube.com/@[YOUR-CHANNEL]'; // TODO: paste your channel link

// The url of the video to show at the top of the page.
// Leave as '' to feature the newest video automatically.
export const FEATURED_URL = '';

// Categories, in the order the filter buttons appear.
// A category with no videos yet shows as "Soon".
export const CATEGORIES = [
  { id: 'math', label: 'Math Adventures' },
  { id: 'science', label: 'Science Explorers' },
  { id: 'gk', label: 'General Knowledge' },
];

export const VIDEOS = [
  {
    url: 'https://youtu.be/beSav7mw4CU',
    title: 'Mission: Catch the Spillover! Regrouping Addition',
    episode: 'Ep. 4',
    category: 'math',
    description:
      'When the ones add up to more than 9, where does the extra go? Ms. Abacus shows how to carry the spillover into the tens.',
    duration: '5:27',
    keywords: 'regrouping, carrying, 2-digit addition, adding, tens, ones, spillover, 28 + 37',
  },
  {
    url: 'https://youtu.be/C224MGOpciM',
    title: '2-Digit Addition: Break Apart Numbers into Tens & Ones',
    episode: 'Ep. 3',
    category: 'math',
    description:
      'Add 2-digit numbers the easy way: split each number into tens and ones, add them, then put them back together.',
    duration: '5:18',
    keywords: '2-digit addition, adding, tens, ones, partitioning, break apart, 32 + 45',
  },
  {
    url: 'https://youtu.be/QzuOAbVqsOs',
    title: 'The Friends of Numbers: Number Bonds',
    episode: 'Ep. 2',
    category: 'math',
    description:
      'Meet number bonds: pairs of numbers that go together to make a bigger number, like 4 and 6 making 10.',
    duration: '5:16',
    keywords: 'number bonds, friends of 10, pairs, adding, subtraction, friendship station',
  },
  {
    url: 'https://youtu.be/RGkAxDRsoJ0',
    title: 'Place Value: Hundreds, Tens and Ones',
    episode: '',
    category: 'math',
    description:
      'Where does each digit live? Ms. Abacus shows how hundreds, tens and ones give every digit its value.',
    duration: '5:33',
    keywords: 'place value, hundreds, tens, ones, digits, numbers',
  },
];

// ---- Helpers (no need to edit) ---------------------------------------------

// Works with youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID and /embed/ID links
export const getVideoId = (url = '') => {
  const match = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
};

export const thumbnailFor = (url) => `https://i.ytimg.com/vi/${getVideoId(url)}/hqdefault.jpg`;
export const embedFor = (url) => `https://www.youtube-nocookie.com/embed/${getVideoId(url)}?rel=0`;
export const watchUrlFor = (url) => `https://www.youtube.com/watch?v=${getVideoId(url)}`;

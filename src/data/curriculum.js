// src/data/curriculum.js
//
// The Curriculum page (/curriculum). Edit the text here, not in the page.
// Science Club topics come from scienceClubContent.js, so they match the Science Club page.
// Keep only a few sample topics per programme: the full curriculum stays private.

import { LINKS } from './siteLinks';
import { TOPICS } from './scienceClubContent';
import maya from '../assets/images/science-club/maya.webp';
import isio from '../assets/images/science-club/isio.webp';
import robo from '../assets/images/science-club/robo.webp';
import msAbacus from '../assets/images/characters/ms-abacus.webp';

export const SUBJECT_LINKS = [
  { title: 'Math', href: LINKS.mathTutoring },
  { title: 'Science', href: LINKS.science },
  { title: 'English', href: LINKS.englishExpress },
  { title: 'General Knowledge', href: LINKS.generalKnowledge },
  { title: 'Coding', href: LINKS.coding },
];

// id is used by the filter buttons. exams: links to sections of the Exam Prep page.
export const CURRICULA = [
  {
    id: 'uk',
    flag: '🇬🇧',
    code: 'UK',
    name: 'United Kingdom',
    tint: 'bg-[#FFF9D6]',
    curriculum: 'National Curriculum (England), with GCSE boards AQA and Edexcel',
    levels: 'Key Stages 1–4 · Years 1–11',
    exams: [{ title: 'GCSE', href: '/exam-prep#gcse' }],
  },
  {
    id: 'ng',
    flag: '🇳🇬',
    code: 'NG',
    name: 'Nigeria',
    tint: 'bg-[#E8F6EE]',
    curriculum: 'Nigerian national curriculum, and British-curriculum schools in Nigeria',
    levels: 'Primary 1–6 · JSS 1–3 · SSS 1–3',
    exams: [
      { title: 'Common Entrance', href: '/exam-prep#ng-exams' },
      { title: 'WAEC', href: '/exam-prep#ng-exams' },
      { title: 'NECO', href: '/exam-prep#ng-exams' },
    ],
  },
  {
    id: 'ca',
    flag: '🇨🇦',
    code: 'CA',
    name: 'Canada',
    tint: 'bg-soft',
    curriculum: 'Provincial curricula, including Alberta and Ontario',
    levels: 'Grades 1–11',
    exams: [
      { title: 'Alberta PATs', href: '/exam-prep#alberta-pat' },
      { title: 'Alberta Diploma Exams', href: '/exam-prep#alberta-diploma' },
      { title: 'Ontario EQAO', href: '/exam-prep#eqao' },
    ],
  },
  {
    id: 'us',
    flag: '🇺🇸',
    code: 'US',
    name: 'United States',
    tint: 'bg-[#F6F0FD]',
    curriculum: 'State standards, including Common Core',
    levels: 'Grades 1–11',
    exams: [
      { title: 'State tests', href: '/exam-prep#us-state' },
      { title: 'SAT Math', href: '/exam-prep#sat-math' },
    ],
  },
];

export const MATCH_STEPS = [
  { title: 'Share their school work', text: 'Send the scheme of work, a recent test or homework on WhatsApp.' },
  { title: 'We plan around it', text: "Your child's teacher plans lessons to match what's coming up at school." },
  { title: 'Practise on Google Classroom', text: "Homework and practice are set in your child's own class space, and you get progress updates." },
];

export const OWN_PROGRAMMES = [
  {
    title: 'Science Club: Explorers',
    meta: 'Ages 6–8 · Science Playground',
    img: maya,
    tint: 'bg-[#FFF4B8]',
    topics: TOPICS.explorers,
    link: { title: 'Science Club', href: LINKS.scienceClub },
  },
  {
    title: 'Science Club: Discoverers',
    meta: 'Ages 9–11 · Virtual Science Lab',
    img: robo,
    tint: 'bg-[#DCE9F8]',
    topics: TOPICS.discoverers,
    link: { title: 'Science Club', href: LINKS.scienceClub },
  },
  {
    title: 'Mental Math with Ms. Abacus',
    meta: 'Ages 5+',
    img: msAbacus,
    tint: 'bg-[#DCE9F8]',
    topics: ['Bead counting', 'Adding and subtracting', 'Mental calculation', 'Speed challenges'], // ← change to your real topics
    link: { title: 'Ms. Abacus', href: LINKS.msAbacus },
  },
  {
    title: 'Coding with Scratch',
    meta: 'Ages 6–12 · One-on-one',
    img: isio,
    tint: 'bg-[#FFF4B8]',
    topics: ['Animations', 'Simple games', 'Loops and events', 'Interactive stories'], // ← change to your real topics
    link: { title: 'Coding', href: LINKS.coding },
  },
];

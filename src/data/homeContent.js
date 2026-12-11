// src/data/homeContent.js
//
// All the homepage text that changes often lives here: class time, levels,
// class cards, teachers, reviews and countries. Edit this file, not the
// components. Anything in [SQUARE BRACKETS] is a placeholder to replace.

import { LINKS } from './siteLinks';
import mercyPhoto from '../assets/images/home/teacher-mercy.webp';
import nehikharePhoto from '../assets/images/home/teacher-nehikhare.webp';
import osahonPhoto from '../assets/images/home/teacher-osahon.webp';
import scienceCardImg from '../assets/images/subjects/science.webp';
import mathCardImg from '../assets/images/subjects/math.webp';
import englishCardImg from '../assets/images/subjects/english.webp';
import codingCardImg from '../assets/images/subjects/coding.webp';
import { TUTORING_PRICE } from './subjects';

// ---- Science Club ----------------------------------------------------------

export const CLUB = {
  launchMonth: 'March 2027',
  monthlyPrice: '₦15,000',
  classTime: '3:00 pm Nigeria (WAT) / 2:00 pm UK',
  clockNote: 'From 28 March, UK clocks go forward, so the class is at 3:00 pm in the UK too.',
};

export const LEVELS = [
  {
    name: 'Explorers',
    ages: '6–8',
    space: 'Science Playground',
    intro: 'First steps in science: senses, plants, materials, forces, light and sound.',
    samples: [
      'Plant a bean and keep a plant diary',
      'Investigate magnets',
      'Put on a shadow puppet show',
      'Build a rubber-band guitar',
    ],
  },
  {
    name: 'Discoverers',
    ages: '9–11',
    space: 'Virtual Lab',
    intro: 'Deeper science: cells, body systems, ecosystems, matter, electricity and space.',
    samples: [
      'See real cells in the virtual microscope',
      'Build a real electric circuit',
      'Make a clean-water filter',
      'Run your own science fair investigation',
    ],
  },
];

// ---- "Pick a path" panel ---------------------------------------------------

export const PATHS = [
  {
    letter: '1',
    tint: 'bg-[#CFE2F8]',
    title: 'One-on-one lessons',
    sub: "Math, Science, English, General Knowledge and Coding, around your child's curriculum or rebuilding the foundations. First class is a free demo",
    href: LINKS.tutoring,
  },
  {
    letter: 'S',
    tint: 'bg-secondary',
    title: 'Science Club',
    sub: 'Ages 6–11 · live group class on Saturdays · Nigeria & UK',
    href: '/#club',
  },
  {
    letter: 'E',
    tint: 'bg-[#FFD3DF]',
    title: 'Exam prep',
    sub: 'Common Entrance, WAEC, High School Diploma, SAT and GCSE, with practice tests',
    href: LINKS.examPrep,
  },
  {
    letter: 'F',
    tint: 'bg-[#C9EEDB]',
    title: 'Free resources',
    sub: 'Virtual microscope and math challenges. Start today',
    href: LINKS.mathChallenges,
  },
];

export const CURRICULUM_TAGS = [
  'Nigerian curriculum',
  'UK National Curriculum',
  'GCSE (AQA, Edexcel)',
  'US',
  'Canada',
];

// ---- Class cards ("Find the right class") ---------------------------------
// image: import a photo at the top of this file and put it here, e.g.
//   import clubPhoto from '../assets/images/club.jpg';  ->  image: clubPhoto

// "Find the right class" on the homepage: four programme areas.
// Exam prep and Ms. Abacus are not cards here: exam prep has its own link under the cards.
export const PROGRAMMES_INTRO =
  "Whether your child is following their school curriculum, preparing for an exam or finding a subject hard, we start where they are. When a child is struggling, we find the gaps, rebuild the foundations and create a learning plan around how they learn.";

const ONE_TO_ONE = { value: `${TUTORING_PRICE.ngn} / ${TUTORING_PRICE.usd}`, label: 'Per 1-hr lesson' };

export const PROGRAMMES = [
  {
    title: 'Science & Discovery',
    tag: 'Signature programme',
    sub: 'The live Saturday Science Club, our Virtual Lab and Science Playground, home experiments and one-on-one science lessons.',
    stats: [
      { value: 'Gr 1–11', label: 'Levels' },
      { value: 'Club + 1:1', label: 'Format' },
      { value: 'From ₦15k', label: 'Per month' },
    ],
    image: scienceCardImg,
    imageLabel: 'Science',
    tint: 'bg-[#FFF4B8]',
    href: LINKS.science,
  },
  {
    title: 'Mathematics',
    tag: 'One-on-one',
    sub: "Personalised lessons that follow your child's school curriculum, or rebuild number sense and mental math from the foundations.",
    stats: [
      { value: 'Gr 1–11', label: 'Levels' },
      { value: '1:1', label: 'Format' },
      ONE_TO_ONE,
    ],
    image: mathCardImg,
    imageLabel: 'Math',
    tint: 'bg-[#DCE9F8]',
    href: LINKS.mathTutoring,
  },
  {
    title: 'English & General Knowledge',
    tag: 'One-on-one',
    sub: 'Phonics, reading, comprehension and writing, plus General Knowledge about our world, our heritage and how things work.',
    stats: [
      { value: '5+', label: 'Ages' },
      { value: '1:1', label: 'Format' },
      ONE_TO_ONE,
    ],
    image: englishCardImg,
    imageLabel: 'English',
    tint: 'bg-[#E4DCF8]',
    href: LINKS.englishExpress,
  },
  {
    title: 'Coding & Technology',
    tag: 'One-on-one',
    sub: 'Children design and build their own games and animations in Scratch, with AI for kids.',
    stats: [
      { value: '6–12', label: 'Ages' },
      { value: '1:1', label: 'Format' },
      ONE_TO_ONE,
    ],
    image: codingCardImg,
    imageLabel: 'Coding',
    tint: 'bg-[#E8F6EE]',
    href: LINKS.coding,
  },
];

// ---- Teachers -------------------------------------------------------------

export const TEACHER_VETTING =
  'Every CuriousLab teacher is interviewed, reference-checked and teaches a trial lesson before they meet your child.';

// The About page shows these steps under "Meet the founder and team".
export const TEACHER_INTRO =
  'We look for educators who combine strong subject knowledge with patience, creativity and a real love of teaching children. Every CuriousLab teacher goes through:';
export const TEACHER_STEPS = [
  { title: 'Application review', text: 'Qualifications, subject knowledge and teaching experience.' },
  { title: 'Interview', text: 'Their teaching approach and how they work with children.' },
  { title: 'Trial lesson', text: 'We watch them explain, engage and adapt to the learner.' },
  { title: 'Reference checks', text: 'We speak to referees about their experience and reliability.' },
  { title: 'Final selection', text: 'Only those who meet our standards join the team.' },
];

// bio: leave as '' to hide it until it's written. photo: null shows a placeholder.
export const TEACHERS = [
  {
    name: 'Mercy',
    role: 'Founder',
    bio: "Mercy is the Founder of CuriousLab Academy and an educator with a Master's degree (M.Eng.) in Food Science and Engineering from Lanzhou University of Technology, China. With a background in food science research and education, she is passionate about making science engaging, practical and accessible to children. She founded CuriousLab to inspire young minds to ask questions, explore the world and become confident, curious learners.",
    photo: mercyPhoto,
  },
  {
    name: 'Nehikhare Efehi',
    role: 'Co-Founder & Teacher',
    bio: 'A passionate STEM educator and technology enthusiast committed to making quality STEM education accessible across Nigeria. With academic backgrounds in Biochemistry and Molecular Biology, alongside ongoing studies in Software Development at BYU-Idaho, they bring expertise in full-stack development, Python, AI engineering and data science. They lead curriculum and textbook development, school partnerships and strategic growth, while teaching coding, robotics and SAT Math to inspire the next generation of innovators.',
    photo: nehikharePhoto,
  },
  {
    name: 'Omoragbon Osahon',
    role: 'Teacher · Early Childhood Development',
    bio: 'Ms. Osahon is a certified educator registered with the Teachers Registration Council of Nigeria (TRCN). She holds a B.Ed. in Guidance and Counselling, with additional certifications in British Council Core Skills and the Techy Teacher Academy. With a strong interest in early childhood development and inclusive education, she helps children build academic, social and life skills through engaging, child-centred teaching, in a supportive space where every child feels valued and encouraged to reach their full potential.',
    photo: osahonPhoto,
  },
];

// ---- Reviews --------------------------------------------------------------
// Use real words, with permission (a WhatsApp message is enough).
// Fix typos only. No full names or photos of children.
// To add a review, copy one { ... } block below and change it.

export const REVIEWS = [
  {
    quote:
      "Anytime anyone needs a maths tutor, it's always going to be CuriousLab!\nI didn't even tell you, but I received an Honours Award because my average was really good. Mathematics really boosted my overall performance and helped me achieve a great average.",
    who: 'Grade 11 Student, Calgary, Alberta, Canada',
    subject: 'Math tutoring',
  },
];

// ---- Countries ------------------------------------------------------------

export const COUNTRIES = [
  { code: 'NG', name: 'Nigeria', club: 'Science Club', clubOpen: true },
  { code: 'UK', name: 'United Kingdom', club: 'Science Club · GCSE', clubOpen: true },
  { code: 'US', name: 'United States', club: 'Science Club: join the waitlist', clubOpen: false },
  { code: 'CA', name: 'Canada', club: 'Science Club: join the waitlist', clubOpen: false },
];
// src/data/homeContent.js
//
// All the homepage text that changes often lives here: class time, levels,
// class cards, teachers, reviews and countries. Edit this file, not the
// components. Anything in [SQUARE BRACKETS] is a placeholder to replace.

import { LINKS } from './siteLinks';
import mercyPhoto from '../assets/images/home/teacher-mercy.webp';
import nehikharePhoto from '../assets/images/home/teacher-nehikhare.webp';
import osahonPhoto from '../assets/images/home/teacher-osahon.webp';
import clubCardPhoto from '../assets/images/home/hero-experiment.webp';
import mathCardPhoto from '../assets/images/home/hero-live-class.webp';
import gcseCardPhoto from '../assets/images/home/card-gcse.webp';
import abacusCardPhoto from '../assets/images/home/card-abacus.webp';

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
    letter: 'S',
    tint: 'bg-secondary',
    title: 'Science Club',
    sub: 'Ages 6–11 · live group class on Saturdays · Nigeria & UK',
    href: '/#club',
  },
  {
    letter: '1',
    tint: 'bg-[#CFE2F8]',
    title: 'One-on-one tutoring',
    sub: "Math, Science, English and GCSE, built around your child's school curriculum",
    href: LINKS.tutoring,
  },
  {
    letter: 'A',
    tint: 'bg-[#FFD3DF]',
    title: 'Ms. Abacus',
    sub: 'Abacus mental math on our learning platform',
    href: LINKS.msAbacus,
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

export const PROGRAMMES = [
  {
    title: 'Science Club',
    tag: 'Flagship',
    sub: 'Live Saturday science with the Science Playground, Virtual Lab and journal.',
    stats: [
      { value: '6–11', label: 'Ages' },
      { value: 'Group', label: 'Format' },
      { value: '₦15k', label: 'Per month' },
    ],
    image: clubCardPhoto,
    imageLabel: 'Photo: a Science Club class',
    tint: 'bg-[#FFF4B8]',
    href: LINKS.scienceClub,
  },
  {
    title: 'One-on-one Math',
    tag: 'Your curriculum',
    sub: "From early years to Year 11, following your child's school.",
    stats: [
      { value: 'All', label: 'Years' },
      { value: '1:1', label: 'Format' },
      { value: '₦15k / $12', label: 'Per 1-hr lesson' },
    ],
    image: mathCardPhoto,
    imageLabel: 'Photo: a one-on-one math lesson',
    tint: 'bg-[#DCE9F8]',
    href: LINKS.mathTutoring,
  },
  {
    title: 'GCSE Science',
    tag: 'AQA · Edexcel',
    sub: 'Built on Oak National Academy lessons, with monthly tests from past-paper questions.',
    stats: [
      { value: '10–11', label: 'UK Years' },
      { value: '1:1', label: 'Format' },
      { value: '₦15k / $12', label: 'Per 1-hr lesson' },
    ],
    image: gcseCardPhoto,
    imageLabel: 'Photo: a GCSE science lesson',
    tint: 'bg-[#E4DCF8]',
    href: LINKS.gcseScience,
  },
  {
    title: 'Ms. Abacus',
    tag: 'Platform',
    sub: 'Abacus mental math, level by level, starting with place value.',
    stats: [
      { value: '5+', label: 'Ages' },
      { value: 'Online', label: 'Format' },
      { value: '₦20k', label: 'Per month' },
    ],
    image: abacusCardPhoto,
    imageLabel: 'Screenshot: the Ms. Abacus platform',
    tint: 'bg-[#FFD3DF]',
    href: LINKS.msAbacus,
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
    role: 'Founder . Operation Lead',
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
    {
    quote:
      'We cannot recommend CuriousLab highly enough! Since our children started learning (Science and Math) with CuriousLab, we have seen remarkable improvements in their performance across different subjects. The dedication, patience and genuine commitment to their learning have made such a positive difference. We are truly grateful for the support they receive.',
    short:
      'We cannot recommend CuriousLab highly enough! Since our children started learning (Science and Math) with CuriousLab, we have seen remarkable improvements in their performance.',
    who: 'Parent of three children in Grades 1, 3 and 8, UK',
    subject: 'Science & Math tutoring',
  },
];

// ---- Countries ------------------------------------------------------------

export const COUNTRIES = [
  { code: 'NG', name: 'Nigeria', club: 'Science Club', clubOpen: true },
  { code: 'UK', name: 'United Kingdom', club: 'Science Club · GCSE', clubOpen: true },
  { code: 'US', name: 'United States', club: 'Science Club: join the waitlist', clubOpen: false },
  { code: 'CA', name: 'Canada', club: 'Science Club: join the waitlist', clubOpen: false },
];

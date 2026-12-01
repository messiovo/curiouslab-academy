// src/data/subjects.js
//
// One block per subject page. The page lives at /subjects/<id>, e.g. /subjects/math.
// ─── HOW TO ADD A SUBJECT ───────────────────────────────────────────────────
// Copy one block, give it a new id, change the text, then add it to the
// Subjects menu in Navbar.jsx. No new page or route needed.
// Leave review as null to hide the review section.
// ────────────────────────────────────────────────────────────────────────────

import { LINKS } from './siteLinks';

// Hero pictures (leave image: null on a subject to show no picture)
import mathImg from '../assets/images/subjects/math.webp';
import scienceImg from '../assets/images/subjects/science.webp';
import gkImg from '../assets/images/subjects/general-knowledge.webp';
import englishImg from '../assets/images/subjects/english.webp';
import codingImg from '../assets/images/subjects/coding.webp';

// Booking buttons on every subject and exam page
export const BOOKING = {
  label: 'Book a lesson', // change to 'Book a free trial' to offer a trial
  note: '', // e.g. 'Your first 30-minute lesson is free.'
};

export const TUTORING_PRICE = { ngn: '₦15,000', usd: '$12', per: 'per one-hour lesson' };

const subjects = {
  math: {
    id: 'math',
    image: mathImg,
    imageAlt: 'Ms. Abacus teaching place value with blocks while Isio and Maya raise their hands',
    name: 'Math',
    heroTint: 'bg-soft',
    eyebrow: 'One-on-one Math tutoring',
    title: 'Math that finally makes sense',
    intro:
      "Live one-on-one Math lessons for Grades 1–11. We follow your child's school curriculum, or teach our own programme that builds strong mental math.",
    facts: [
      { label: 'Grades', value: '1–11' },
      { label: 'Format', value: '1:1 online' },
    ],
    teachingNow: 'Grades 1, 2, 3, 5, 6, 8, 9 and 11',
    optionsTitle: 'Two ways to learn',
    options: [
      {
        badge: 'A',
        title: 'Your school curriculum',
        text: 'Send us the scheme of work or topic list. Lessons follow what your child is learning in class, so it helps with homework and tests.',
      },
      {
        badge: 'B',
        title: 'CuriousLab Mental Math programme',
        text: 'Our own step-by-step programme that builds number sense and mental math, especially for younger children.',
      },
    ],
    levels: [
      { name: 'Grades 1–3', topics: ['Counting', 'Place value', 'Number bonds', 'Addition and subtraction', 'Mental math'] },
      { name: 'Grades 4–6', topics: ['Times tables', 'Fractions', 'Decimals', 'Word problems', 'Measurement'] },
      { name: 'Grades 7–11', topics: ['Algebra', 'Geometry', 'Ratio and percentages', 'Statistics', 'Exam prep'] },
    ],
    curricula: ['Nigerian curriculum', 'UK National Curriculum', 'GCSE Maths', 'US Common Core', 'Alberta', 'Ontario', 'SAT Math'],
    review: {
      quote:
        "Anytime anyone needs a maths tutor, it's always going to be CuriousLab!\nI received an Honours Award because my average was really good.",
      who: 'Grade 11 Student, Calgary, Alberta, Canada',
    },
    relatedTitle: 'More ways to practise',
    related: [
      { title: 'Ms. Abacus', text: 'Abacus mental math, level by level. Ages 5+.', cta: 'Explore Ms. Abacus', to: LINKS.msAbacus },
      { title: 'Free worksheets', text: 'Printable practice that goes with our cartoons.', cta: 'Download free', to: LINKS.mathChallenges },
      { title: 'CuriousLab TV', text: 'Short math cartoons with Ms. Abacus.', cta: 'Watch now', to: LINKS.youtube },
    ],
    ctaTitle: "Ready to build your child's confidence in Math?",
  },

  science: {
    id: 'science',
    image: scienceImg,
    imageAlt: 'Isio in goggles inflating a balloon in a science experiment, with RoboBuddy',
    name: 'Science',
    heroTint: 'bg-[#E8F6EE] dark:bg-[#1B2E25]',
    eyebrow: 'One-on-one Science tutoring',
    title: 'Science explained, step by step',
    intro:
      'Live one-on-one Science from Grade 2 to Grade 11. Younger children learn through our own fun, hands-on lessons with the Science Playground and Virtual Lab. Older students get Physics, Chemistry and Biology, including GCSE and exam preparation.',
    facts: [
      { label: 'Grades', value: '2–11' },
      { label: 'Format', value: '1:1 online' },
    ],
    teachingNow: 'Grades 2, 5 and 6 · UK Year 8 · UK Year 10 (GCSE) · Canada Grade 11',
    optionsTitle: 'Two stages of science',
    options: [
      {
        badge: '2–6',
        title: 'Grades 2–6: the CuriousLab way',
        text: 'Our own fun science lessons, with experiments using things from home. Children also explore the Science Playground (Grades 2–3) and the Virtual Science Lab (Grades 4–6) between lessons.',
      },
      {
        badge: '7–11',
        title: 'Grades 7–11: school and exams',
        text: "Physics, Chemistry and Biology that follow your child's school curriculum, plus focused revision for GCSE, Alberta PATs and Diplomas, and other exams.",
      },
    ],
    levels: [
      { name: 'Grades 2–6 · Our science programme', topics: ['Living things', 'Plants and animals', 'Materials', 'Forces', 'Light and sound', 'Home experiments'] },
      { name: 'Grades 7–9', topics: ['Cells', 'Particles and matter', 'Energy', 'Electricity', 'Ecosystems'] },
      { name: 'Grades 10–11', topics: ['Physics', 'Chemistry', 'Biology', 'Practicals', 'Exam technique'] },
    ],
    curricula: ['Nigerian curriculum', 'UK National Curriculum', 'GCSE (AQA, Edexcel)', 'Alberta PATs', 'Alberta Diploma', 'Ontario', 'US state tests'],
    review: null, // TODO: add the Year 10 GCSE review when the parent sends it
    relatedTitle: 'More ways to explore science',
    related: [
      { title: 'Science Club', text: 'Live group science on Saturdays. Ages 6–11.', cta: 'Join free in March', to: LINKS.scienceClub },
      { title: 'Playground and Virtual Lab', text: 'Used in Grade 2–6 lessons. Try the microscope free.', cta: 'Try the microscope', to: LINKS.microscope },
      { title: 'Exam prep', text: 'GCSE, Alberta and US tests.', cta: 'See exam prep', to: LINKS.examPrep },
    ],
    ctaTitle: 'Help your child feel confident in Science',
  },

  'general-knowledge': {
    id: 'general-knowledge',
    image: gkImg,
    imageAlt: 'Maya and Isio looking at a globe, with the Nigerian and Canadian flags behind them',
    name: 'General Knowledge',
    heroTint: 'bg-[#FFF9D6] dark:bg-[#3A3518]',
    eyebrow: 'One-on-one General Knowledge',
    title: 'Know your world, one lesson at a time',
    intro:
      "Live one-on-one lessons in Geography, History and Civic Education, tailored to where your child lives and where your family comes from, then opening out to the whole world.",
    facts: [
      { label: 'Ages', value: '6–11' },
      { label: 'Format', value: '1:1 online' },
    ],
    teachingNow: 'Ages 7 and 10 · Nigerian families living in Canada',
    optionsTitle: 'Built around your family',
    options: [
      {
        badge: '1',
        title: 'Where you live',
        text: 'The geography, history and government of the country your child lives in, so school topics make sense.',
      },
      {
        badge: '2',
        title: 'Where your family comes from',
        text: 'Your heritage country too, so a Nigerian child growing up in Canada or the UK also knows Nigeria: its land, peoples, history and culture.',
      },
      {
        badge: '3',
        title: 'The whole world',
        text: 'Continents, oceans, great civilisations, famous people and being a good global citizen.',
      },
    ],
    levels: [
      { name: 'Ages 6–8', topics: ['Me and my community', 'Maps and globes', 'My country', 'My heritage country', 'Festivals and heroes'] },
      { name: 'Ages 9–11', topics: ['Continents and oceans', 'Great African kingdoms', 'How countries are governed', "Children's rights", 'Global citizens'] },
    ],
    curricula: ['Geography', 'History', 'Civic Education', 'Nigeria', 'Canada', 'UK', 'Your heritage country'],
    review: null,
    relatedTitle: 'You might also like',
    related: [
      { title: 'Science tutoring', text: 'Fun, hands-on science from Grade 2.', cta: 'See Science', to: LINKS.science },
      { title: 'English Express', text: 'Reading and writing for young learners.', cta: 'See English', to: LINKS.englishExpress },
    ],
    ctaTitle: 'Help your child know where they live and where they come from',
  },

  english: {
    id: 'english',
    image: englishImg,
    imageAlt: 'Maya reading a picture book with the letters A, B and C floating around her',
    name: 'English Express',
    heroTint: 'bg-soft',
    eyebrow: 'One-on-one English',
    title: 'English Express',
    intro:
      'Live one-on-one English for young learners and for children learning English as a new language: reading, writing, speaking and listening.',
    facts: [
      { label: 'Ages', value: '5+' },
      { label: 'Format', value: '1:1 online' },
    ],
    teachingNow: 'Age 5, UK · reading and writing',
    optionsTitle: 'Two ways to learn',
    options: [
      { badge: 'A', title: 'Young readers and writers', text: 'Phonics, reading, handwriting and first sentences, at your child’s pace.' },
      { badge: 'B', title: 'English as a new language', text: 'For children who speak another language, such as French: speaking, listening, reading and writing.' },
    ],
    levels: [
      { name: 'Ages 5–7', topics: ['Phonics', 'Early reading', 'Handwriting', 'Simple sentences'] },
      { name: 'Ages 8+', topics: ['Reading comprehension', 'Grammar', 'Creative writing', 'Speaking confidence'] },
    ],
    curricula: ['UK National Curriculum', 'Nigerian curriculum', 'English as a new language'],
    review: null,
    relatedTitle: 'You might also like',
    related: [
      { title: 'General Knowledge', text: 'Geography, History and Civic Education.', cta: 'See General Knowledge', to: LINKS.generalKnowledge },
      { title: 'Math tutoring', text: 'Grades 1–11, with mental math for younger children.', cta: 'See Math', to: LINKS.mathTutoring },
    ],
    ctaTitle: 'Help your child read, write and speak with confidence',
  },

  coding: {
    id: 'coding',
    image: codingImg,
    imageAlt: 'Isio building a cat game on his laptop while RoboBuddy cheers',
    name: 'Coding',
    heroTint: 'bg-[#E8F6EE] dark:bg-[#1B2E25]',
    eyebrow: 'One-on-one Coding',
    title: 'Coding: build your own games',
    intro:
      'Live one-on-one coding lessons where children design and build their own games and animations in Scratch, learning to think like programmers.',
    facts: [
      { label: 'Ages', value: '6–12' },
      { label: 'Format', value: '1:1 online' },
    ],
    teachingNow: '',
    optionsTitle: 'What children learn',
    options: [
      { badge: 'A', title: 'Scratch games and animations', text: 'Drag-and-drop coding to make characters move, talk and play. Every few lessons, a finished game to show off.' },
      { badge: 'B', title: 'AI for kids: coming soon', text: 'Simple, safe projects that show how computers learn. Ask us to join the waitlist.' },
    ],
    levels: [
      { name: 'Ages 6–8', topics: ['Moving sprites', 'Loops', 'Sounds and costumes', 'My first game'] },
      { name: 'Ages 9–12', topics: ['Variables and scores', 'Conditions', 'Game design', 'Sharing projects'] },
    ],
    curricula: ['Scratch', 'Computational thinking'],
    review: null,
    relatedTitle: 'You might also like',
    related: [
      { title: 'Science tutoring', text: 'Fun, hands-on science from Grade 2.', cta: 'See Science', to: LINKS.science },
      { title: 'Math tutoring', text: 'Logic and problem solving go hand in hand with coding.', cta: 'See Math', to: LINKS.mathTutoring },
    ],
    ctaTitle: 'Turn screen time into making time',
  },
};

export default subjects;

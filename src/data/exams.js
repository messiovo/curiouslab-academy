// src/data/exams.js
//
// The Exam Prep page (/exam-prep). To add an exam, copy a block and change it.
// country: 'us' | 'ca' | 'uk' | 'ng'  (used by the filter buttons)
// badge:   'NEW', 'TEACHING NOW' or ''

export const EXAM_PRICE = '₦20,000 or $17 / hour';

const exams = [
  {
    id: 'sat-math',
    country: 'us',
    countryLabel: 'US',
    name: 'SAT Math',
    who: 'High school · Grades 10–12',
    text: 'One-on-one SAT Math prep with our co-founder: algebra, problem solving, data analysis and test strategy for the digital SAT.',
    subjects: ['Algebra', 'Problem solving', 'Advanced math', 'Timed practice'],
    price: '$35/hr · $300 for 10 hrs · ₦40,000/hr',
    badge: 'NEW',
    featured: true,
  },
  {
    id: 'gcse',
    country: 'uk',
    countryLabel: 'UK',
    name: 'GCSE Science',
    who: 'Years 10–11',
    text: 'Built on Oak National Academy lessons, with monthly tests written from AQA and Edexcel past-paper questions.',
    subjects: ['Biology', 'Chemistry', 'Physics'],
    price: EXAM_PRICE,
    badge: 'TEACHING NOW',
  },
  {
    id: 'alberta-pat',
    country: 'ca',
    countryLabel: 'Canada · Alberta',
    name: 'Provincial Achievement Tests (PATs)',
    who: 'Grades 6 and 9',
    text: "Preparation for Alberta's Grade 6 and Grade 9 provincial tests, following the Alberta curriculum.",
    subjects: ['Math', 'Science'],
    price: EXAM_PRICE,
  },
  {
    id: 'alberta-diploma',
    country: 'ca',
    countryLabel: 'Canada · Alberta',
    name: 'Diploma Exams',
    who: 'Grade 12 (30-level courses)',
    text: 'Build the foundations in Grade 11, then prepare for the 30-level diploma exams.',
    subjects: ['Biology 30', 'Chemistry 30', 'Physics 30', 'Math 30-1'],
    price: EXAM_PRICE,
  },
  {
    id: 'eqao',
    country: 'ca',
    countryLabel: 'Canada · Ontario',
    name: 'EQAO Assessments',
    who: 'Grades 3, 6 and 9',
    text: "Practice and confidence for Ontario's provincial Math assessments.",
    subjects: ['Math'],
    price: EXAM_PRICE,
  },
  {
    id: 'us-state',
    country: 'us',
    countryLabel: 'US',
    name: 'State Tests',
    who: 'Grades 3–8',
    text: "Each state has its own spring tests (such as STAAR in Texas). Tell us your state and we'll prepare for it.",
    subjects: ['Math', 'Science'],
    price: EXAM_PRICE,
  },
  {
    id: 'ng-exams',
    country: 'ng',
    countryLabel: 'Nigeria',
    name: 'Common Entrance, BECE and WAEC',
    who: 'Primary 6 · JSS 3 · SS 3',
    text: 'Structured preparation for Nigerian entrance and school-leaving exams, with regular practice tests.',
    subjects: ['Math', 'Science', 'English'],
    price: '₦60,000 / month · 40-min lessons, twice a week',
    badge: 'NEW',
  },
];

export default exams;

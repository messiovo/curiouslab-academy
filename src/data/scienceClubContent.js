// src/data/scienceClubContent.js
//
// Text for the Science Club page (/science-hub). Edit here, not in the page.
// Price and class time come from CLUB in homeContent.js, so both pages always match.

import { CLUB } from './homeContent';
import mayaImg from '../assets/images/science-club/maya.webp';
import isioImg from '../assets/images/science-club/isio.webp';
import roboImg from '../assets/images/science-club/robo.webp';

export const WORLDS = {
  lab: {
    level: 'Discoverers',
    ages: '9–11',
    title: 'Virtual Science Lab',
    tagline: 'Think like a scientist.',
    text: 'Virtual experiments, observations and interactive tools for investigating real science ideas.',
    points: [
      'Explore specimens under a virtual microscope',
      'Investigate heart rate and food webs',
      'Record observations and draw conclusions',
    ],
    button: 'Explore the Lab',
  },
  playground: {
    level: 'Explorers',
    ages: '6–8',
    title: 'Science Playground',
    tagline: 'Learn through play.',
    text: 'Playful challenges, games and guided adventures with Maya, Isio and RoboBuddy.',
    points: ['Play interactive science games', 'Solve fun discovery missions', 'Explore the world around you'],
    button: 'Enter the Playground',
  },
};

export const STEPS = [
  { n: '01', name: 'Hook', text: 'Start with a fascinating question or mystery.' },
  { n: '02', name: 'Lesson', text: 'Understand the science behind the question.' },
  { n: '03', name: 'Do', text: 'Experiment, investigate and explore.' },
  { n: '04', name: 'Show', text: 'Present findings and share discoveries.' },
];

// A few topics only, not the full curriculum
export const TOPICS = {
  explorers: ['My five senses', 'Plants', 'Magnets', 'Light and shadows'],
  discoverers: ['Cells', 'The human body', 'Electric circuits', 'Space'],
};

export const CHARACTERS = [
  {
    name: 'Maya',
    img: mayaImg,
    ring: 'border-[#A06CD5]',
    text: 'A cheerful explorer who loves asking questions and discovering how the world works.',
  },
  {
    name: 'Isio',
    img: isioImg,
    ring: 'border-secondary',
    text: 'A curious young scientist who never stops experimenting and turning questions into discoveries.',
  },
  {
    name: 'RoboBuddy',
    img: roboImg,
    ring: 'border-primary',
    text: 'Your friendly robot companion, always ready to guide you through fun science missions and challenges.',
  },
];

export const FAQS = [
  {
    q: 'What does my child need?',
    a: 'Your child needs a computer, tablet or laptop with a reliable internet connection. A notebook and pencil will also come in handy. For our hands-on experiments, we sometimes use simple, everyday materials found at home. Parents will be told ahead of time about any materials needed.',
  },
  {
    q: 'What if we miss a Saturday class?',
    a: 'No worries! We understand that family schedules can change. Class recordings are available to registered members, so children can catch up on missed lessons and revisit topics whenever they need to.',
  },
  {
    q: 'How many children are in a class?',
    a: 'Science Club classes are group sessions. A teacher leads the lesson and an assistant helps in the chat, so every child can ask questions and share ideas.',
  },
  {
    q: 'Is it safe for my child?',
    a: "Absolutely. Children's safety is important to us. Our online lessons are teacher-guided and designed for children. All activities are age-appropriate, and hands-on experiments come with safety instructions. We recommend adult supervision whenever it's needed.",
  },
  {
    q: 'What happens after the free month?',
    a: `The free month lets your child experience the Science Club: live classes, the Virtual Science Lab or Science Playground (depending on their age group) and science activities. After that, membership continues at ${CLUB.monthlyPrice} a month. Nothing is charged automatically: you choose whether to continue, and we'll send subscription details before the free month ends.`,
  },
];

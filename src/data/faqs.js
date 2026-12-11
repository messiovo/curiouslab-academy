// src/data/faqs.js
//
// Every question on the FAQ page (/faq) and the homepage FAQ lives here.
// To add a question, copy one { q, a } line into the right group.
// home: true  → also shows on the homepage (keep it to about 5).
// Science Club questions come from scienceClubContent.js, so they stay the same on both pages.

import { CLUB } from './homeContent';
import { FAQS as CLUB_FAQS } from './scienceClubContent';
import { TUTORING_PRICE } from './subjects';

export const FAQ_GROUPS = [
  {
    id: 'lessons',
    icon: '📅',
    title: 'Lessons',
    items: [
      {
        q: 'How do one-on-one lessons work?',
        a: "Your child has live lessons online with their own CuriousLab teacher. Lessons follow your child's school curriculum, or one of our programmes like Mental Math.",
        home: true,
      },
      {
        q: 'How do we choose a lesson time?',
        a: "We agree a time with you on WhatsApp, around your family's week and time zone.",
        home: true,
      },
      {
        q: 'Where do lessons happen?',
        a: 'On Google Classroom. Each child gets their own class space, where they join live lessons and hand in homework.',
      },
      {
        q: 'Can we reschedule a lesson?',
        a: "Yes. Message us at least 3 hours before the lesson starts and we'll move it to another time.",
        home: true,
      },
      {
        q: 'What if my child misses a lesson?',
        a: "The teacher waits 15 minutes. If your child hasn't joined by then, the lesson counts as taken and isn't rescheduled. If we ever have to cancel, we'll always reschedule at no cost.",
      },
      {
        q: 'Is there homework?',
        a: 'Yes, set and handed in on Google Classroom, so you can see what your child is working on.',
      },
    ],
  },
  {
    id: 'fees',
    icon: '💳',
    title: 'Fees and payments',
    items: [
      {
        q: 'How much do lessons cost?',
        a: `One-on-one tutoring is ${TUTORING_PRICE.ngn} / ${TUTORING_PRICE.usd} per hour. Ms. Abacus is ₦20,000 a month. The Science Club is free in ${CLUB.launchMonth}, then ${CLUB.monthlyPrice} a month. Exam prep prices are on the Exam Prep page.`,
        home: true,
      },
      {
        q: 'Can my child try a class first?',
        a: 'Yes. Your child\'s first one-on-one class is a free 30-minute demo with a CuriousLab teacher. There is nothing to pay, and you only book more lessons if you\'re happy.',
        home: true,
      },
      {
        q: 'How do we pay?',
        a: "Fees are paid monthly. From January 2027 you'll pay through a secure Paystack link by card or bank transfer.",
      },
      // Refund policy: add here when it's decided, e.g.
      // { q: 'Do you have a refund policy?', a: '...' },
    ],
  },
  {
    id: 'club',
    icon: '🔬',
    title: 'Science Club',
    items: CLUB_FAQS,
  },
  {
    id: 'curriculum',
    icon: '📚',
    title: 'Curriculum',
    items: [
      {
        q: "Do you follow my child's school curriculum?",
        a: 'Yes. We teach the UK, Nigerian, Canadian and US curricula. Send us your child\'s scheme of work or homework and the teacher plans around it.',
      },
      {
        q: 'Which grades do you teach?',
        a: 'Grades 1–11, plus exam prep for GCSE, SAT Math, Canadian and US tests, and Nigerian exams.',
      },
    ],
  },
  {
    id: 'safety',
    icon: '🛡️',
    title: 'Safety and privacy',
    items: [
      {
        q: 'Who teaches my child?',
        a: 'A CuriousLab teacher who has been interviewed, reference-checked and taught a trial lesson before meeting your child.',
      },
      {
        q: 'Are lessons recorded?',
        a: 'One-on-one lessons are not recorded. Science Club group sessions are recorded so members can catch up.',
      },
    ],
  },
  {
    id: 'tech',
    icon: '💻',
    title: 'Tech and getting started',
    items: [
      {
        q: 'What device does my child need?',
        a: 'A laptop, computer or tablet with a camera, microphone and reliable internet. A laptop is easiest for homework.',
      },
      {
        q: 'Can anyone use the Science Playground and Virtual Lab?',
        a: 'Anyone can try the first unit free. Members unlock the rest.',
      },
    ],
  },
];

// Questions marked home: true, in the order above
export const HOME_FAQS = FAQ_GROUPS.flatMap((g) => g.items.filter((i) => i.home));

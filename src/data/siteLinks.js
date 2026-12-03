// src/data/siteLinks.js
//
// Every link used by the Navbar, Footer and Homepage lives here.
// When a new page is ready, change its link in this one file and
// every button that points to it updates automatically.
//
// TODO = the page doesn't exist yet, so the link points somewhere safe for now.

export const LINKS = {
  home: '/',

  // Science Club (points to your existing Science Hub page for now)
  scienceClub: '/science-hub',
  joinClub: '/join-science-club',
  clubWaitlist: '/join-science-club',

  // Free
  microscope: '/virtual-science-lab/microscope',
  mathChallenges: '/free-resources',
  youtube: '/videos', // the CuriousLab YouTube Learning Hub page

  // Subjects
  generalKnowledge: '/subjects/general-knowledge',
  gcseScience: '/exam-prep#gcse',
  mathTutoring: '/subjects/math',
  msAbacus: '/abacus-learning',
  englishExpress: '/subjects/english',
  otherClasses: '/other-classes',
  tutoring: '/book', // Book a lesson form

  science: '/subjects/science',
  coding: '/subjects/coding',
  examPrep: '/exam-prep',

  // About
  curriculum: '/curriculum',
  about: '/about',
  teachers: '/about#team',
  careers: '/careers',
  teachWithUs: '/careers?role=teacher', // opens Careers with "Online Teacher" picked
  contact: '/contact',
  faq: '/faq',
  login: '/login',
  account: '/account',
  // Your reusable Paystack payment link for Science Club membership (from January).
  // Leave '' until you have it: the account page then asks parents to pay by transfer via WhatsApp.
  clubPayment: '',

  // WhatsApp (number in international format, no + or spaces)
  whatsappNumber: '2348153010297',
  whatsappMessage: "Hello CuriousLab, I'd like to know more about your classes.",

  // Footer
  schools: '/for-schools',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  childSafety: '/privacy-policy', // TODO: child-safety page
};

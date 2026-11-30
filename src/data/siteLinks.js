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
  joinClub: '/enroll',
  clubWaitlist: '/contact', // TODO: waitlist form for US & Canada families

  // Free
  microscope: '/virtual-science-lab/microscope',
  mathChallenges: '/free-resources',
  youtube: '#', // TODO: paste your YouTube channel URL

  // Subjects
  generalKnowledge: '/science-hub', // part of the Science Club
  gcseScience: '/contact', // TODO: GCSE Science page
  mathTutoring: '/contact', // TODO: Math tutoring page
  msAbacus: '/abacus-learning',
  englishExpress: '/courses/english-express',
  otherClasses: '/courses', // TODO: "Other classes" page (Bible & more)
  tutoring: '/contact', // TODO: One-on-one tutoring / booking page

  // About
  curriculum: '/#curriculum', // section on the homepage for now
  about: '/about',
  teachers: '/about', // TODO: teachers page or section
  careers: '/careers',
  contact: '/contact',
  login: '/enroll', // TODO: login page

  // WhatsApp (number in international format, no + or spaces)
  whatsappNumber: '2348153010297',
  whatsappMessage: "Hello CuriousLab, I'd like to know more about your classes.",

  // Footer
  schools: '/contact', // TODO: "For Schools (coming soon)" page
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  childSafety: '/privacy-policy', // TODO: child-safety page
};

// src/data/seo.js
//
// What Google (and WhatsApp/Facebook link previews) show for each page.
// title:       under ~60 characters. The most important words first.
// description: under ~155 characters. Written for parents, says what they get.
// noindex:     true hides a page from Google (admin, thank-you pages…).
// To add a page: add its path here AND in public/sitemap.xml.

export const SITE_URL = 'https://curiouslabacademy.com'; // no slash at the end
export const SITE_NAME = 'CuriousLab Academy';
export const DEFAULT_IMAGE = '/og-image.jpg'; // in the public folder, 1200 × 630

export const DEFAULT_SEO = {
  title: 'CuriousLab Academy | Live Online Science & Math Classes for Kids',
  description:
    'Live online lessons in Science, Math, English and Coding for children in Nigeria, the UK, Canada and the US. One-on-one tutoring and a Saturday Science Club.',
};

export const PAGE_SEO = {
  '/': DEFAULT_SEO,

  // Science
  '/science-hub': {
    title: 'Science Club for Kids Ages 6–11 | CuriousLab Academy',
    description:
      'Live Saturday science classes with experiments, the Science Playground and a Virtual Lab. For children aged 6–11 in Nigeria and the UK.',
  },
  '/join-science-club': {
    title: 'Join the CuriousLab Science Club',
    description: 'Sign your child up for the CuriousLab Science Club: live group science classes on Saturdays for ages 6–11.',
  },
  '/science-playground': {
    title: 'Science Playground: Science Games for Kids 6–8 | CuriousLab',
    description:
      'Play science games and discovery missions with Maya, Isio and RoboBuddy. Fun, interactive science for children aged 6–8. Try the first unit free.',
  },
  '/virtual-science-lab': {
    title: 'Virtual Science Lab for Kids 9–11 | CuriousLab Academy',
    description:
      'Run online science experiments: look through a microscope, measure heart rate and build food webs. An interactive virtual lab for ages 9–11.',
  },
  '/virtual-science-lab/microscope': {
    title: 'Free Virtual Microscope for Kids | CuriousLab Academy',
    description:
      'Look at cells and tiny specimens up close with our free online microscope for kids. Zoom, focus and discover. No download needed.',
  },
  '/virtual-science-lab/heart-rate': {
    title: 'Heart Rate Experiment for Kids | CuriousLab Virtual Lab',
    description: 'An interactive online experiment that shows how exercise changes your heart rate. Part of the CuriousLab Virtual Science Lab.',
  },
  '/virtual-science-lab/food-web': {
    title: 'Food Web Builder for Kids | CuriousLab Virtual Lab',
    description: 'Build a food web and see how plants and animals depend on each other. An interactive science activity for children.',
  },

  // Subjects
  '/subjects/math': {
    title: 'Online Math Tutor for Kids, Grades 1–11 | CuriousLab',
    description:
      "One-on-one online Math lessons that follow your child's school curriculum (UK, Nigerian, Canadian or US), or our Mental Math programme.",
  },
  '/subjects/science': {
    title: 'Online Science Tutor for Kids, Grades 2–11 | CuriousLab',
    description:
      'One-on-one Science lessons with hands-on experiments and our virtual lab. Physics, Chemistry and Biology for older students.',
  },
  '/subjects/english': {
    title: 'English Express: Online English Lessons for Kids | CuriousLab',
    description: 'One-on-one reading, writing and speaking lessons for children aged 5 and up, online with a friendly CuriousLab teacher.',
  },
  '/subjects/general-knowledge': {
    title: 'General Knowledge Lessons for Kids 6–11 | CuriousLab',
    description:
      'Geography, History and Civic Education for ages 6–11, about where your family lives, your heritage country and the wider world.',
  },
  '/subjects/coding': {
    title: 'Scratch Coding Classes for Kids 6–12 | CuriousLab Academy',
    description: 'One-on-one online Scratch coding lessons. Children build animations, games and stories while learning to think like programmers.',
  },
  '/abacus-learning': {
    title: 'Abacus & Mental Math for Kids 5+ | Ms. Abacus | CuriousLab',
    description: 'Learn mental math with Ms. Abacus: bead counting, fast calculation and practice games for children aged 5 and up.',
  },
  '/exam-prep': {
    title: 'Exam Prep: SAT Math, GCSE, WAEC & More | CuriousLab Academy',
    description:
      'Online exam preparation for SAT Math, GCSE Science, Alberta PATs and Diplomas, Ontario EQAO, US state tests, Common Entrance, WAEC and NECO.',
  },
  '/other-classes': {
    title: 'Bible Classes for Kids & Other Classes | CuriousLab Academy',
    description: 'Online Bible classes for ages 5–16 and other enrichment classes from CuriousLab Academy.',
  },
  '/curriculum': {
    title: 'Our Curriculum: UK, Nigerian, Canadian & US | CuriousLab',
    description:
      "Lessons that follow your child's school curriculum in the UK, Nigeria, Canada or the US, plus CuriousLab's own science, math and coding programmes.",
  },

  // Free
  '/free-resources': {
    title: 'Free Math & Science Worksheets for Kids | CuriousLab Academy',
    description: 'Free printable worksheets, math challenges and abacus practice for children. Download and print at home or in class.',
  },
  '/videos': {
    title: 'Science & Math Videos for Kids | CuriousLab on YouTube',
    description: 'Short, fun learning videos in Science, Math and General Knowledge with Ms. Abacus, Maya, Isio and RoboBuddy.',
  },

  // About and contact
  '/about': {
    title: 'About CuriousLab Academy | Our Story and Teachers',
    description:
      'Meet the team behind CuriousLab Academy, an online school helping children in Nigeria, the UK and Canada ask questions and love learning.',
  },
  '/for-schools': {
    title: 'Science Programmes for Schools | CuriousLab Academy',
    description: 'Bring live science lessons, our virtual lab and teacher support to your school. Partner with CuriousLab Academy.',
  },
  '/book': {
    title: 'Book a Lesson | CuriousLab Academy',
    description: 'Book one-on-one online lessons in Math, Science, English, General Knowledge or Coding. We agree a time that suits you.',
  },
  '/contact': {
    title: 'Contact Us | CuriousLab Academy',
    description: 'Questions about lessons, fees or the Science Club? Chat with us on WhatsApp or send a message. We usually reply the same day.',
  },
  '/faq': {
    title: 'FAQ: Questions Parents Ask | CuriousLab Academy',
    description: 'Answers about lessons, fees, rescheduling, Google Classroom, the Science Club and more.',
  },
  '/careers': {
    title: 'Careers: Online Teacher & Admin Jobs | CuriousLab Academy',
    description: 'Join CuriousLab Academy. We are hiring part-time online teachers and an admin and social media assistant. Fully remote.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | CuriousLab Academy',
    description: "How CuriousLab Academy collects, uses and protects parents' and children's personal information.",
  },
  '/terms-of-service': {
    title: 'Terms of Service | CuriousLab Academy',
    description: 'The terms for lessons, the Science Club, payments, rescheduling and using the CuriousLab Academy website.',
  },

  // Hidden from Google
  '/admin': { title: 'Admin | CuriousLab Academy', description: '', noindex: true },
  '/account': { title: 'My account | CuriousLab Academy', description: 'Your CuriousLab Academy account and membership.', noindex: true },
  '/login': { title: 'Log in | CuriousLab Academy', description: 'Log in to your CuriousLab Academy account.', noindex: true },
};

// src/data/privacyPolicy.js
//
// The Privacy Policy page (/privacy-policy). Edit the text here, not in the page.
// Each section: { id, title, blocks }. A block is one of:
//   'A paragraph as a plain string'
//   { list: ['item', 'item'] }
//   { heading: 'A small heading' }
// Remember to change LAST_UPDATED whenever you change anything.

export const LAST_UPDATED = '1 December 2026';

export const INTRO = [
  'Welcome to CuriousLab Academy, run by CuriousLab Ltd, a company registered in Nigeria with the Corporate Affairs Commission ("CuriousLab", "we", "our" or "us").',
  'We believe children should have the freedom to explore, ask questions and learn in a supportive environment. We also know how important it is to protect the personal information that parents, guardians, students and job applicants trust us with.',
  'This policy explains what we collect, why, where it is stored, who we share it with, how long we keep it and the choices you have. It covers our website, our lessons and the Science Club, our interactive tools (such as the Science Playground and Virtual Lab) and job applications.',
];

export const SECTIONS = [
  {
    id: 'collect',
    title: '1. Information we collect',
    blocks: [
      'We collect only what we reasonably need to teach your child and run CuriousLab.',
      { heading: 'From parents and guardians' },
      {
        list: [
          'Your name, email address, phone or WhatsApp number and country.',
          'Your relationship to the student.',
          'Messages you send us through our forms, WhatsApp or email.',
          'Payment records, such as the amount paid and the date. We do not see or store card details (see section 5).',
        ],
      },
      { heading: 'About students' },
      {
        list: [
          "Your child's first name (and full name where needed for their class space).",
          'Age or grade, school curriculum and the subjects they need help with.',
          'Attendance, homework, practice results, progress notes and feedback.',
          'Work your child creates in lessons, such as answers, drawings, experiment observations and assignments.',
          'For the Science Club: video and audio recordings of group sessions (see section 4).',
        ],
      },
      { heading: 'From job applicants' },
      {
        list: [
          'Your name, email, phone number, country and city.',
          'Your CV, experience, subjects or skills, availability and any links you share (such as a portfolio or intro video).',
        ],
      },
      { heading: 'When you use our website' },
      {
        list: [
          'Basic technical information, such as your browser, device and IP address, which our hosting and security services use to run the site.',
          'Your progress in our interactive tools (for example, which Science Playground units are unlocked) once logins are available.',
        ],
      },
      'Student information is given to us by a parent or guardian, not collected directly from children.',
    ],
  },
  {
    id: 'use',
    title: '2. How we use information',
    blocks: [
      {
        list: [
          'To arrange and teach lessons, and match your child with the right teacher.',
          'To agree lesson times and send schedules, reminders and updates.',
          "To set homework, track progress and share feedback with you.",
          'To run the Science Club, including recorded sessions for members to catch up.',
          'To manage memberships, payments and access to our interactive tools.',
          'To answer your questions and support requests.',
          'To review job applications and hire teachers and staff. An AI tool (Google Gemini) reads CVs and application answers and suggests how well they match the role. Applicants can always ask for a member of our team to review their application.',
          'To keep our website and services secure and improve our lessons and resources.',
          'To send news about our programmes, only if you have agreed to receive it.',
        ],
      },
      "We never use children's information for advertising, and we never sell anyone's information.",
    ],
  },
  {
    id: 'children',
    title: "3. Children's privacy and parental consent",
    blocks: [
      'Most of the people we teach are children. Under the Nigeria Data Protection Act, anyone under 18 is a child, so we ask a parent or legal guardian for consent before we collect information about them.',
      {
        list: [
          'A parent or guardian books lessons or joins the Science Club for their child, using our forms or WhatsApp.',
          "We confirm the booking and your child's details with you directly before the first lesson. This is how we check that consent comes from a parent or guardian.",
          'For children in the United States under 13, we follow the Children\'s Online Privacy Protection Act (COPPA) and only collect what is needed for lessons, with a parent\'s consent.',
          'Children do not have public profiles on our website, and they cannot message other students through it.',
          "You can ask to see, correct or delete your child's information at any time (see section 9).",
        ],
      },
      "We will ask for separate permission before using a child's photo, video, voice or work in marketing or anywhere public, such as social media. You can withdraw that permission at any time.",
    ],
  },
  {
    id: 'recordings',
    title: '4. Lessons and recordings',
    blocks: [
      'One-on-one lessons take place on Google Classroom and are not recorded.',
      'Science Club group sessions are recorded so that members who miss a Saturday can catch up. Recordings:',
      {
        list: [
          'are shared only with registered Science Club members and our teachers;',
          'are never posted publicly without separate permission from every parent whose child can be seen or heard;',
          'are deleted after 6 months.',
        ],
      },
      "If you would prefer your child's camera to stay off during recorded sessions, just tell us.",
    ],
  },
  {
    id: 'sharing',
    title: '5. Who we share information with',
    blocks: [
      'We do not sell or rent personal information. We share it only when we need to, with:',
      {
        list: [
          "Our teachers, who see the details they need to teach your child.",
          'Google (Google Classroom, Google Meet and Firebase/Google Cloud), which runs our lessons and stores our website data, and Google Gemini, which helps us review job applications.',
          'WhatsApp (Meta), because our forms open a WhatsApp message to us and we use WhatsApp to talk with families.',
          'Paystack, which processes payments (from January 2027). Card and bank details go straight to Paystack and are never seen or stored by us.',
          'YouTube, which shows the learning videos on our website.',
          'Authorities, only when the law requires it, or to protect the safety of a child or others.',
        ],
      },
      'These services have their own privacy policies. We choose well-known providers with strong security.',
    ],
  },
  {
    id: 'cookies',
    title: '6. Cookies',
    blocks: [
      'Our website uses only the cookies and similar storage it needs to work, such as remembering your light or dark mode choice and, once logins are available, keeping you signed in. We do not use advertising cookies.',
      'Embedded YouTube videos may set their own cookies when you play them.',
      'You can clear or block cookies in your browser settings. Some features, such as staying logged in, may then stop working.',
    ],
  },
  {
    id: 'retention',
    title: '7. How long we keep information',
    blocks: [
      {
        list: [
          'Student records (progress, homework, attendance): while your child takes lessons with us, then 2 years after their last lesson, so we can pick up where we left off if you return.',
          'Science Club recordings: 6 months.',
          "Enquiries that don't lead to lessons: 12 months.",
          'Payment records: as long as Nigerian tax and accounting law requires.',
          'Job applications: 12 months, then deleted, unless you join our team.',
        ],
      },
      'After that, we delete the information or make it anonymous. You can ask us to delete it sooner (see section 9).',
    ],
  },
  {
    id: 'security',
    title: '8. Keeping information safe and where it is stored',
    blocks: [
      'We protect information with secure, password-protected accounts, access rules on our database and by giving each team member access only to what they need.',
      'Our providers, mainly Google, may store information on servers outside Nigeria. When this happens, we rely on providers that offer strong protections, as the Nigeria Data Protection Act requires.',
      'No system is completely secure, but if a data breach ever affects you or your child, we will tell you and the relevant authority as the law requires.',
    ],
  },
  {
    id: 'rights',
    title: '9. Your rights',
    blocks: [
      'Depending on where you live, you can ask us to:',
      {
        list: [
          'show you the information we hold about you or your child;',
          'correct anything that is wrong;',
          'delete it;',
          'stop or limit some uses of it, or withdraw consent you gave;',
          'give you a copy in a format you can take elsewhere.',
        ],
      },
      'Email us at the address in section 12. We will reply within one month.',
      'If you are unhappy with how we handle your information, you can complain to the authority in your country: the Nigeria Data Protection Commission (Nigeria), the Information Commissioner\'s Office (UK), the Office of the Privacy Commissioner of Canada, or the Federal Trade Commission (US). We would appreciate the chance to put things right first.',
    ],
  },
  {
    id: 'laws',
    title: '10. The laws we follow',
    blocks: [
      'CuriousLab is based in Nigeria and follows the Nigeria Data Protection Act 2023. Because we teach families abroad, we also follow UK data protection law (UK GDPR) for families in the UK, PIPEDA for families in Canada and COPPA for children under 13 in the United States.',
    ],
  },
  {
    id: 'changes',
    title: '11. Changes to this policy',
    blocks: [
      'We will update this page when our services or the law change, and change the "Last updated" date at the top. If a change is important, we will also tell current families directly.',
    ],
  },
  {
    id: 'contact',
    title: '12. Contact us',
    blocks: [
      'For any question or request about privacy, contact:',
      {
        list: [
          'CuriousLab Ltd (registered with the Corporate Affairs Commission, Nigeria)',
          'Ibeju-Lekki, Lagos, Nigeria',
          'Email: mercy@curiouslabacademy.com',
          'WhatsApp: +234 815 301 0297',
        ],
      },
    ],
  },
];

export const CLOSING = "Your child's curiosity deserves room to grow. Their privacy deserves to be protected every step of the way.";

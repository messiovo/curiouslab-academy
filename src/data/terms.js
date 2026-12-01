// src/data/terms.js
//
// The Terms of Service page (/terms-of-service). Edit the text here, not in the page.
// Blocks: 'a paragraph' | { list: ['item', 'item'] } | { heading: 'A small heading' }
// Remember to change LAST_UPDATED whenever you change anything.

export const LAST_UPDATED = '1 December 2026';

export const INTRO = [
  'These Terms of Service ("Terms") explain how lessons, the Science Club and our website work, and what we and families agree to. CuriousLab Academy is run by CuriousLab Ltd, a company registered in Nigeria with the Corporate Affairs Commission ("CuriousLab", "we", "our" or "us").',
  'Please read them before booking. If anything is unclear, message us and we will happily explain.',
];

export const SECTIONS = [
  {
    id: 'agreement',
    title: '1. Agreeing to these Terms',
    blocks: [
      'By booking lessons, joining the Science Club, paying fees or using our website, you agree to these Terms.',
      'Lessons are booked by a parent or legal guardian aged 18 or over, who agrees to these Terms on behalf of their child.',
      'Our Privacy Policy explains how we look after personal information and forms part of these Terms.',
    ],
  },
  {
    id: 'services',
    title: '2. Our services',
    blocks: [
      {
        list: [
          "One-on-one tutoring in Math, Science, English, General Knowledge and Coding, following your child's school curriculum or our own programmes.",
          'Exam preparation, including SAT Math, GCSE, Canadian and US tests and Nigerian exams.',
          'The CuriousLab Science Club: live group science classes on Saturdays, with the Science Playground or Virtual Science Lab.',
          'Ms. Abacus Mental Math, other classes (such as Bible classes) and free learning resources.',
        ],
      },
      'Lessons are live and online, mainly on Google Classroom. Details such as prices, ages and times are shown on the relevant page of our website and may be updated from time to time.',
    ],
  },
  {
    id: 'booking',
    title: '3. Booking and lesson times',
    blocks: [
      'You can book through our website forms or WhatsApp. We agree lesson times with you on WhatsApp, around your family and time zone.',
      'Please make sure the details you give us, such as your child\'s age, grade and curriculum, are accurate, so we can match the right teacher.',
    ],
  },
  {
    id: 'fees',
    title: '4. Fees and payment',
    blocks: [
      'Fees are paid monthly. The current prices are on our website.',
      'Payments are made by bank transfer to our business account. From January 2027, payments will be made through a secure Paystack link by card or bank transfer. Card details are handled by Paystack and never seen or stored by us.',
      'Lessons for a month begin once that month\'s payment has been received. If a payment is late, we may pause lessons until it is made.',
      'We will give you at least one month\'s notice before any price change affects you.',
    ],
  },
  {
    id: 'rescheduling',
    title: '5. Rescheduling, missed and cancelled lessons',
    blocks: [
      {
        list: [
          'To reschedule, message us at least 3 hours before the lesson starts, and we will move it to another time.',
          "If your child has not joined within 15 minutes of the start time, the teacher will log out and the lesson counts as taken. It won't be rescheduled.",
          'If we ever have to cancel a lesson, we will always reschedule it at no extra cost.',
          "Problems with your own internet, power or device may be treated like a missed lesson. If it happens, message us straight away and we'll do our best to help.",
        ],
      },
    ],
  },
  {
    id: 'club',
    title: '6. The Science Club',
    blocks: [
      {
        list: [
          'The Science Club is currently open to families in Nigeria and the United Kingdom. Families elsewhere can join the waiting list.',
          'Membership is free in March 2027, then charged monthly at the price shown on our website. Nothing is charged automatically: you choose whether to continue each month.',
          'You can stop your membership at any time by telling us before the next month\'s payment.',
          'Classes run on Saturdays at the time shown on our website. Group sessions are recorded so members can catch up, as explained in our Privacy Policy.',
          "Recordings are for members' own use only and must not be downloaded, shared or posted anywhere.",
        ],
      },
    ],
  },
  {
    id: 'safety',
    title: '7. Online safety and conduct',
    blocks: [
      'We want every lesson to be safe, kind and focused. We ask families to:',
      {
        list: [
          'make sure a parent or responsible adult is nearby during lessons, especially for younger children;',
          'have children join from a quiet, suitable space, appropriately dressed;',
          'not record, photograph or screenshot lessons, teachers or other students;',
          'speak respectfully to teachers and other students, with no abusive, bullying or discriminatory language;',
          'follow safety instructions for any hands-on experiment, with adult help when needed.',
        ],
      },
      'If these rules are seriously or repeatedly broken, we may pause or end lessons. We will always talk to you first unless a child\'s safety is at risk.',
    ],
  },
  {
    id: 'accounts',
    title: '8. Accounts and online tools',
    blocks: [
      'When logins become available for the Science Playground, Virtual Lab and other tools, please keep your login details private and don\'t share your membership with other families.',
      'Our free tools and resources are offered as they are. We work hard to keep them running, but they may sometimes be unavailable while we fix or improve them.',
    ],
  },
  {
    id: 'content',
    title: '9. Our content and your child\'s work',
    blocks: [
      'Our lessons, worksheets, videos, games, characters (including Maya, Isio, RoboBuddy and Ms. Abacus), text, graphics and logos belong to CuriousLab Ltd.',
      {
        list: [
          'You may use them for your own child\'s learning, and teachers may print free worksheets for their own classroom.',
          'You may not copy, sell, share publicly or make your own versions of them without our written permission.',
        ],
      },
      "Your child's own work, such as their drawings and answers, stays theirs. We will only use it in public, for example on social media, with your separate permission.",
    ],
  },
  {
    id: 'third-party',
    title: '10. Other services we use',
    blocks: [
      'Some parts of our service run on other companies\' platforms, including Google Classroom and Google Meet, WhatsApp, Paystack and YouTube. Their own terms also apply when you use them, and we are not responsible for problems with those platforms.',
    ],
  },
  {
    id: 'liability',
    title: '11. Limits on our responsibility',
    blocks: [
      'We teach with care and skill, but we cannot guarantee particular grades or exam results, because they also depend on many things outside our lessons.',
      'As far as the law allows, CuriousLab Ltd is not responsible for indirect or unexpected losses arising from the use of our services, and our total responsibility to you is limited to the fees you paid us in the 3 months before the problem.',
      'Nothing in these Terms takes away any rights you have under the consumer laws of the country where you live.',
    ],
  },
  {
    id: 'ending',
    title: '12. Stopping lessons',
    blocks: [
      'You can stop lessons or the Science Club at any time by letting us know before your next monthly payment.',
      'We may stop providing a service if fees remain unpaid, if section 7 is seriously broken, or if we close a programme. If we close a programme, we will give you notice and agree a fair way to handle any lessons already paid for.',
    ],
  },
  {
    id: 'law',
    title: '13. Governing law',
    blocks: [
      'These Terms are governed by the laws of the Federal Republic of Nigeria. If you live in another country, you also keep any protections its consumer laws give you.',
    ],
  },
  {
    id: 'changes',
    title: '14. Changes to these Terms',
    blocks: [
      'We may update these Terms as our services change. We will post the new version on this page with a new "Last updated" date and give current families at least 30 days\' notice of important changes.',
    ],
  },
  {
    id: 'contact',
    title: '15. Contact us',
    blocks: [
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

export const CLOSING = 'Thank you for trusting CuriousLab with your child\'s learning. We look forward to many curious questions together.';

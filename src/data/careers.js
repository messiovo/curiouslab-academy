// src/data/careers.js
//
// Everything on the Careers page that changes lives here.
// To close a role, set open: false. To add a subject or tool, add it to its list.

export const HIRING_NOTE = 'Interviews from January 2027';

export const ROLES = [
  {
    id: 'teacher',
    open: true,
    tag: 'TEACHING',
    tint: 'bg-[#FFF4B8]',
    title: 'Online Teacher',
    meta: 'Part-time · Remote · Flexible hours',
    description:
      'Teach one-on-one and small-group lessons to children aged 5–16, following their school curriculum or our own programmes.',
    points: [
      'Choose the subjects you can teach: Math, Science, English, General Knowledge, Coding, Bible and more',
      'Plan fun, clear lessons and share short progress updates with parents',
      'Comfortable teaching on Zoom or Google Meet',
      'Experience with UK, Nigerian, Canadian or US curricula is a plus',
    ],
  },
  {
    id: 'admin-social',
    open: true,
    tag: 'ADMIN & SOCIAL MEDIA',
    tint: 'bg-[#DCE9F8]',
    title: 'Admin & Social Media Assistant',
    meta: 'Part-time · Remote/Hybrid',
    description:
      'Keep CuriousLab running smoothly and grow our presence on YouTube, TikTok, Instagram, Facebook, X and LinkedIn.',
    points: [
      'Reply to parent enquiries on WhatsApp and email, and help schedule lessons',
      'Create and post graphics and short videos (Canva, CapCut)',
      'Record or edit voice-overs for our learning videos',
      'Track what works and share a short weekly report',
    ],
  },
];

export const PERKS = [
  { icon: '🌍', title: 'Work from anywhere', text: 'All lessons and work are online. You just need a laptop and good internet.' },
  { icon: '🕒', title: 'Flexible hours', text: 'Teach the slots that suit you, across UK, Canadian and Nigerian time zones.' },
  { icon: '🔬', title: 'Our own tools', text: 'Teach with our Science Playground, Virtual Lab, microscope and Ms. Abacus dashboard.' },
  { icon: '🌱', title: 'Grow with us', text: 'Join early, and grow as we open new subjects and countries.' },
];

export const HIRING_STEPS = ['Application review', 'Interview', 'Trial lesson or task', 'Reference checks', 'Final selection'];

// ---- Form options -----------------------------------------------------------

export const EXPERIENCE = ['Less than 1 year', '1–3 years', '3–5 years', '5+ years'];

// Teacher questions
export const SUBJECTS = ['Math', 'Science', 'English', 'General Knowledge', 'Coding (Scratch)', 'Bible', 'SAT Math', 'GCSE', 'Nigerian exams'];
export const AGES = ['Ages 5–8', 'Ages 9–11', 'Ages 12–14', 'Ages 15–16'];
export const CURRICULA = ['Nigerian', 'British (UK)', 'Canadian', 'American', 'None yet'];

// Admin & social media questions
export const PLATFORMS = ['YouTube', 'TikTok', 'Instagram', 'Facebook', 'X (Twitter)', 'LinkedIn', 'WhatsApp Business'];
export const TOOLS = ['Canva', 'CapCut', 'Adobe Express', 'Premiere Rush', 'Audacity / Descript', 'Meta Business Suite', 'Buffer / Hootsuite', 'Notion'];

/**
 * LUMORA 2.0 (2027) — SINGLE SOURCE OF TRUTH
 * -----------------------------------------
 * Content team: Edit only this file to update dates, Devfolio link,
 * tracks, schedule, prize pool, sponsors, FAQs, and organizer contacts.
 * Items marked [UPDATE] are placeholders until 2027 details are locked.
 */

export const EVENT = {
  name: 'LUMORA', edition: '2.0', year: '2027', motto: 'Design the Unseen',
  organizer: 'MACE and GDG', venue: 'Indoor Stadium, MACE',
  dateLabel: '13–14 February 2027', format: 'UI/UX Hackathon', registrationsOpen: false,
  startDate: '2027-02-13T09:00:00+05:30',
};

export const ABOUT = {
  paragraphs: [
    'LUMORA started in early 2026 as a two-day, design-first hackathon by GDG on Campus MACE — skipping boilerplate code sprints so teams could go deep on research, interface craft, visual storytelling, and working prototypes.',
    'In 2027, LUMORA 2.0 returns. Figma, Framer, Penpot, or code — bring your workflow and spend 48 hours turning a messy real-world problem into something clear.',
  ],
  quickFacts: [
    { label: 'Duration', value: '2 Days' },
    { label: 'Team Size', value: '1–3' },
    { label: 'Last Edition', value: 'Jan 31, 2026' },
    { label: 'Platform', value: 'Devfolio' },
  ],
};

export const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Design-First Judging',
    description:
      'Scored on problem framing, usability, visual hierarchy, accessibility, and interactive prototyping — not backend complexity.',
  },
  {
    index: '02',
    title: 'Live Mentor Rounds',
    description:
      'Short critique checkpoints with working product designers and alumni before final submission.',
  },
  {
    index: '03',
    title: 'Small Teams',
    description:
      '1 to 3 members keeps decisions sharp and ensures every portfolio piece is genuinely yours.',
  },
  {
    index: '04',
    title: 'Swag & Certificates',
    description:
      'Verified certificates, category recognition awards, and Devfolio swag for finalists.',
  },
];

// [UPDATE] Confirm final 2027 challenge tracks
export const TRACKS = [
  {
    id: '01',
    title: 'Product & Interface UX',
    tag: 'Core Track',
    summary:
      'Reimagine everyday digital workflows — civic tools, campus systems, or personal utilities — into calm, usable interfaces.',
    deliverables: ['User research notes', 'Clickable prototype', 'Component sheet'],
  },
  {
    id: '02',
    title: 'Visual Storytelling',
    tag: 'Brand & Web',
    summary:
      'Build an editorial landing experience or campaign identity where typography, motion, and layout carry the narrative.',
    deliverables: ['Visual direction', 'Responsive views', 'Motion cues'],
  },
  {
    id: '03',
    title: 'Inclusive & Accessible Design',
    tag: 'Impact Track',
    summary:
      'Design solutions that hold up across contrast limits, screen readers, older devices, and low-bandwidth contexts.',
    deliverables: ['Accessibility audit', 'WCAG-checked palette', 'Interactive flow'],
  },
  {
    id: '04',
    title: 'Open Concept',
    tag: 'Wildcard',
    summary:
      'Bring an experimental interaction idea that doesn’t fit a neat box — and show why it deserves to exist.',
    deliverables: ['Concept pitch', 'Working demo', 'Case study notes'],
  },
];

export const TIMELINE = [
  {
    step: '01',
    date: '13 Jan 2027',
    title: 'Website & Registration Live',
    description: 'Official portal opens for solo & team applications on Devfolio.',
    color: '#4285F4',
  },
  {
    step: '02',
    date: '30 Jan 2027',
    title: 'Abstract Submission Deadline',
    description: 'Final day to submit your idea abstract and lock your spot.',
    color: '#EA4335',
  },
  {
    step: '03',
    date: '05 Feb 2027',
    title: 'Announcement of Shortlisted Teams',
    description: 'Selected teams receive confirmation and onboarding details.',
    color: '#FBBC04',
  },
  {
    step: '04',
    date: '13 Feb 2027',
    title: 'Hackathon Begins',
    description: 'Check-in, track reveal, kickoff & 18-hour design sprint at MACE.',
    color: '#34A853',
    highlight: true,
  },
  {
    step: '05',
    date: '14 Feb 2027',
    title: 'Hackathon Ends',
    description: 'Final prototype submissions, live pitches & prize distribution.',
    color: '#4285F4',
  },
];

export const PRIZES = {
  total: '₹1,00,000',
  main: [
    { rank: '2nd', title: 'Second Prize', amount: '₹25,000', color: '#4285F4' },
    { rank: '1st', title: 'First Prize', amount: '₹50,000', color: '#FBBC04', winner: true },
    { rank: '3rd', title: 'Third Prize', amount: '₹15,000', color: '#EA4335' },
  ],
  special: [
    { title: 'Best Innovative Design', amount: '₹5,000', color: '#34A853' },
    { title: 'Best UX Design', amount: '₹5,000', color: '#4285F4' },
  ],
};

// [UPDATE] Replace placeholder names with partner logos once confirmed
export const SPONSOR_TIERS = [
  {
    tier: 'Ecosystem & Title Partners',
    slots: ['Devfolio', 'Partner Slot TBA'],
  },
  {
    tier: 'Community Partners',
    slots: ['Community 01', 'Community 02', 'Community 03', 'Community 04'],
  },
];

export const FAQS = [
  {
    question: 'How do I register for LUMORA 2.0?',
    answer:
      'All applications and final submissions run through Devfolio. Click “Apply with Devfolio” once registrations open to register solo or with a team of up to 3.',
  },
  {
    question: 'Do I need to know how to code?',
    answer:
      'No. Evaluation centers on UI/UX, product thinking, visual craft, and interactive prototyping — Figma, Framer, Penpot, or code are all fine.',
  },
  {
    question: 'What is the team size and fee?',
    answer:
      '1 to 3 members per team, and registration is free — same format as LUMORA 2026.',
  },
  {
    question: 'Can we start designing early?',
    answer:
      'Moodboards and blank files are fine, but core concepts and prototypes must be built during the event window.',
  },
  {
    question: 'Who can join?',
    answer:
      'Students from any college or discipline interested in product, web, or visual design — beginners welcome.',
  },
];

// [UPDATE] Add real coordinator names and numbers before launch
export const CONTACTS = [
  { name: 'Malavika Saju', role: 'Contact', phone: '+91 97785 76946', photo: '/assets/malavika-saju.jpg' },
  { name: 'Adithya Krishna', role: 'Contact', phone: '+91 96569 84266', photo: '/assets/adithya-krishna.jpg' },
];

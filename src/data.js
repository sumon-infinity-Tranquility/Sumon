// ============================================================
//  CONTENT — single source of truth for the whole site.
//  Edit here to update the portfolio. The chatbot backend
//  (api/chat.js) mirrors the knowledge-base string below.
// ============================================================

export const profile = {
  name: 'Md Mahmudul Hasan Sumon',
  alias: 'Sumon Infinity',
  tagline: 'Building ventures, tech, and ideas from Dhaka.',
  role: 'Operations & Admin @ Live Corps · IT & Management @ DIU',
  location: 'Dhaka, Bangladesh',
  available: true,
  bio: `I'm Md Mahmudul Hasan Sumon — also known as Sumon Infinity. I handle operations and admin at Live Corps, a venture builder spanning F&B, retail, logistics, and tech, while studying IT & Management at Daffodil International University. I'm driven by turning raw ideas into working ventures — from procurement and finance systems to product concepts like AgriVibes. Right now I'm building my personal brand and exploring where technology and business meet.`,
  // Drop your real photos into /public/images with these exact names.
  heroPhoto: '/images/hero.jpg',
  aboutPhoto: '/images/about.jpg',
}

export const stats = [
  { value: '4+', label: 'Ventures & brands' },
  { value: '2+', label: 'Years in operations' },
  { value: '1', label: 'National pitch (Creaventure 4.0)' },
]

export const skillGroups = [
  {
    title: 'Business & Operations',
    icon: 'Briefcase',
    blurb: 'Keeping ventures running behind the scenes.',
    skills: [
      'Procurement',
      'Finance Documentation',
      'Vendor Management',
      'Administration',
      'Process Building',
      'Inventory & Logistics',
    ],
  },
  {
    title: 'IT & Infrastructure',
    icon: 'Server',
    blurb: 'The technical backbone of an organization.',
    skills: [
      'IT Procurement',
      'Systems Setup',
      'Hardware & Software',
      'Technical Support',
      'Networking Basics',
      'Tooling & Automation',
    ],
  },
  {
    title: 'Web & App Development',
    icon: 'Code2',
    blurb: 'Turning ideas into things people can use.',
    skills: [
      'HTML / CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Responsive Design',
    ],
  },
  {
    title: 'Venture Building',
    icon: 'Rocket',
    blurb: 'From concept and pitch to brand.',
    skills: [
      'Strategy',
      'Pitching',
      'Product Concepts',
      'Brand Building',
      'Market Research',
      'Team Coordination',
    ],
  },
]

export const projects = [
  {
    name: 'Live Ventures / Live Corps',
    tag: 'Operations',
    year: 'Present',
    role: 'Operations & Admin',
    description:
      'Venture builder spanning F&B, retail, logistics, and tech. I run day-to-day operations and administration — procurement, finance documentation, vendor coordination, and IT infrastructure across the group.',
    highlights: ['Procurement', 'Finance Docs', 'IT Infrastructure', 'Admin'],
    accent: 'from-amber-soft to-amber',
    link: null,
  },
  {
    name: 'AgriVibes',
    tag: 'Product Concept',
    year: '2024',
    role: 'Co-creator & Pitch',
    description:
      'An AI-powered agricultural platform concept aimed at helping farmers make smarter decisions. Pitched at Creaventure 4.0, a national idea competition.',
    highlights: ['AI Concept', 'AgriTech', 'National Pitch', 'Strategy'],
    accent: 'from-emerald-400 to-teal-500',
    link: null,
  },
  {
    name: 'Sumon Infinity',
    tag: 'Personal Brand',
    year: 'Ongoing',
    role: 'Founder & Creator',
    description:
      'My personal brand — the umbrella for my creative work, ideas, and online presence. A space to share what I build and how I think about tech and business.',
    highlights: ['Personal Brand', 'Content', 'Creative'],
    accent: 'from-coral to-rose-500',
    link: null,
  },
  {
    name: 'Tranquility',
    tag: 'Travel Brand',
    year: 'Ongoing',
    role: 'Operations & Admin',
    description:
      'A travel and tourism brand focused on well-planned, calm travel experiences. I support operations, communication, and brand coordination.',
    highlights: ['Travel', 'Operations', 'Brand'],
    accent: 'from-sky-400 to-indigo-500',
    link: null,
  },
]

export const experience = [
  {
    org: 'Live Corps',
    title: 'Operations & Admin',
    period: 'Present',
    points: [
      'Manage procurement and vendor relationships across multiple ventures.',
      'Prepare and organize finance documentation and internal records.',
      'Support IT infrastructure — hardware, software, and technical setup.',
      'Coordinate day-to-day administration for F&B, retail, logistics, and tech units.',
    ],
  },
  {
    org: 'Daffodil International University',
    title: 'BSc — IT & Management',
    period: 'Ongoing',
    points: [
      'Studying at the intersection of information technology and business management.',
      'Applying coursework directly to real venture operations.',
    ],
  },
  {
    org: 'Creaventure 4.0',
    title: 'AgriVibes — National Idea Pitch',
    period: '2024',
    points: [
      'Co-created AgriVibes, an AI-powered agricultural platform concept.',
      'Pitched the idea at a national-level competition.',
    ],
  },
]

// Contact channels — icons resolved in the Contact component.
export const contacts = {
  emails: [
    { label: 'Personal', value: 'sumonmahmud.cgc222@gmail.com' },
    { label: 'Tranquility', value: 'info.tranquilitytravel@gmail.com' },
    { label: 'Live Corps', value: 'sumon@livecorps.com' },
  ],
  whatsapp: [
    { label: 'WhatsApp (Primary)', number: '01531731250', intl: '8801531731250' },
    { label: 'WhatsApp (Business)', number: '01731692008', intl: '8801731692008' },
  ],
  telegram: { number: '01531731250', link: 'https://t.me/+8801531731250' },
  socials: [
    {
      label: 'Facebook',
      icon: 'Facebook',
      href: 'https://www.facebook.com/share/1EepiFWmuV/',
    },
    {
      label: 'Instagram',
      icon: 'Instagram',
      href: 'https://www.instagram.com/sumon.infinity',
    },
    {
      label: 'LinkedIn',
      icon: 'Linkedin',
      href: 'https://www.linkedin.com/in/md-mahmudul-hasan-sumon-98a0352a0',
    },
  ],
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

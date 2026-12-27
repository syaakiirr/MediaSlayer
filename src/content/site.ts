/**
 * MEDIA SLAYER — site content.
 *
 * Every piece of copy, placeholder and link on the site lives here.
 * Anything marked `TBA` / left as an empty string is a placeholder the team
 * replaces later (photos, videos, names, captions, contact details).
 * To add real media, drop files in /public/img or /public/media and set the
 * `image` / `video` fields to their path (e.g. '/img/team-01.jpg').
 */

export const brand = {
  name: 'MEDIA SLAYER',
  headline: ['WE CREATE.', 'WE CONNECT.', 'WE MAKE AN IMPACT.'],
  tagline:
    "We don't just create content. We create with strategy, creativity and purpose.",
  descriptor: 'Digital Communication Team · Universiti Sains Malaysia (USM)',
}

export type NavItem = {
  to:
    | '/'
    | '/about'
    | '/client'
    | '/strategy'
    | '/social'
    | '/works'
    | '/team'
    | '/contact'
  label: string
  short: string
  num: string
  blurb: string
}

export const nav: NavItem[] = [
  { to: '/', label: 'Home', short: 'Home', num: '01', blurb: 'Where it starts' },
  { to: '/about', label: 'About Us', short: 'About', num: '02', blurb: 'Who we are and what drives us' },
  { to: '/client', label: 'Our Client', short: 'Client', num: '03', blurb: 'EXMAG and the AIDC industry' },
  { to: '/strategy', label: 'Strategy & Approach', short: 'Strategy', num: '04', blurb: 'Research, audience, pillars and plan' },
  { to: '/social', label: 'Social Media', short: 'Social', num: '05', blurb: 'TikTok, Facebook and Threads content' },
  { to: '/works', label: 'Creative Works', short: 'Works', num: '06', blurb: 'Videos, posters and design' },
  { to: '/team', label: 'Our Team', short: 'Team', num: '07', blurb: 'Six people, one team' },
  { to: '/contact', label: 'Contact', short: 'Contact', num: '08', blurb: 'Get in touch' },
]

/* ---------------------------------------------------------------- HOME */

export const home = {
  intro:
    'MEDIA SLAYER is a Digital Communication team from Universiti Sains Malaysia (USM). We plan, write, shoot and design digital communication that is built on research and made to connect with real audiences.',
  featured: {
    label: 'Featured Project',
    title: 'Digital Communication for EXMAG',
    client: 'Exclusive Magnitude (M) Sdn Bhd',
    summary:
      'Our strategy and content work for EXMAG — bringing the AIDC industry to social media through TikTok, Facebook and Threads.',
    // Set to '/media/featured.mp4' (or an image path) once uploaded
    video: '',
    poster: '',
  },
}

/* --------------------------------------------------------------- ABOUT */

export const about = {
  background:
    'MEDIA SLAYER is a Digital Communication team from Universiti Sains Malaysia (USM). We bring together research, writing, design and video production to build communication that is strategic, creative and purposeful.',
  // Replace with the team's final background paragraph
  backgroundMore: '',
  mission: '', // e.g. "To …"
  vision: '', // e.g. "To be …"
  values: [
    {
      title: 'Strategy',
      text: 'Every piece of content starts with research and a clear objective.',
    },
    {
      title: 'Creativity',
      text: 'Bold ideas, crafted visuals and stories people stop scrolling for.',
    },
    {
      title: 'Purpose',
      text: 'We create to communicate something that matters, not to fill a feed.',
    },
    {
      title: 'Connection',
      text: 'Content is only as good as the conversation it starts with an audience.',
    },
    {
      title: 'Impact',
      text: 'We measure our work by what it moves — awareness, understanding and action.',
    },
  ],
}

/* -------------------------------------------------------------- CLIENT */

export const client = {
  short: 'EXMAG',
  name: 'Exclusive Magnitude (M) Sdn Bhd',
  // Replace with EXMAG's company background (founding, location, focus)
  background: '',
  industry: {
    title: 'AIDC Industry',
    full: 'Automatic Identification and Data Capture',
    text: 'AIDC covers the technologies that identify objects and capture data about them automatically — without manual keying — so that information flows straight into business systems.',
  },
  solutions: [
    {
      key: 'barcode',
      title: 'Barcode Technology',
      text: 'Encoding and reading product and item information through printed barcodes.',
      detail: '', // EXMAG's specific barcode offering
    },
    {
      key: 'rfid',
      title: 'RFID',
      text: 'Radio Frequency Identification — identifying and tracking tagged items using radio waves.',
      detail: '',
    },
    {
      key: 'mobile',
      title: 'Mobile Computing',
      text: 'Handheld and portable devices that let teams capture and access data on the move.',
      detail: '',
    },
    {
      key: 'wireless',
      title: 'Wireless Communication',
      text: 'Networks and connectivity that move captured data between devices and systems.',
      detail: '',
    },
  ],
}

/* ------------------------------------------------------------ STRATEGY */

export const strategy = {
  research: {
    intro: '',
    // Each finding is a placeholder slot; replace `text` with the real finding
    slots: [
      { label: 'Research method', hint: 'e.g. surveys, interviews, competitor audit, social listening' },
      { label: 'Key insight', hint: 'What the research revealed about EXMAG and its audience' },
      { label: 'Opportunity', hint: 'The communication gap the campaign addresses' },
    ],
  },
  audience: {
    primary: { label: 'Primary audience', hint: 'Who they are, what they need, where they spend time online' },
    secondary: { label: 'Secondary audience', hint: 'Supporting audience segment' },
  },
  objectives: [
    { label: 'Objective 01', hint: 'e.g. awareness — what should people know?' },
    { label: 'Objective 02', hint: 'e.g. engagement — what should people do?' },
    { label: 'Objective 03', hint: 'e.g. perception — what should people feel?' },
  ],
  pillars: [
    { label: 'Pillar 01', hint: 'Content pillar name and purpose' },
    { label: 'Pillar 02', hint: 'Content pillar name and purpose' },
    { label: 'Pillar 03', hint: 'Content pillar name and purpose' },
    { label: 'Pillar 04', hint: 'Content pillar name and purpose' },
  ],
  platforms: [
    { name: 'TikTok', hint: 'Role of TikTok in the plan, content format and posting rhythm' },
    { name: 'Facebook', hint: 'Role of Facebook in the plan, content format and posting rhythm' },
    { name: 'Threads', hint: 'Role of Threads in the plan, content format and posting rhythm' },
  ],
}

/* -------------------------------------------------------------- SOCIAL */

export type SocialPost = {
  id: string
  title: string
  caption: string
  objective: string
  media: string // image or video path once uploaded
  link: string // live post URL once published
}

const emptyPosts = (prefix: string, n: number): SocialPost[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: `Post ${String(i + 1).padStart(2, '0')}`,
    caption: '',
    objective: '',
    media: '',
    link: '',
  }))

export const social = {
  tiktok: {
    name: 'TikTok',
    handle: '', // e.g. '@mediaslayer'
    format: 'Short-form vertical video',
    posts: emptyPosts('tt', 3),
  },
  facebook: {
    name: 'Facebook',
    handle: '',
    format: 'Feed posts, carousels and video',
    posts: emptyPosts('fb', 3),
  },
  threads: {
    name: 'Threads',
    handle: '',
    format: 'Text-led conversation posts',
    posts: emptyPosts('th', 3),
  },
}

/* ------------------------------------------------------- CREATIVE WORKS */

export const workCategories = [
  'Promotional Videos',
  'Posters',
  'Graphic Designs',
  'Other Materials',
] as const

export type WorkCategory = (typeof workCategories)[number]

export type Work = {
  id: string
  title: string
  category: WorkCategory
  description: string
  media: string
  shape: 'wide' | 'tall' | 'square'
}

const singular: Record<WorkCategory, string> = {
  'Promotional Videos': 'Promo Video',
  Posters: 'Poster',
  'Graphic Designs': 'Graphic',
  'Other Materials': 'Material',
}

const slot = (
  n: number,
  category: WorkCategory,
  shape: Work['shape'],
): Work => ({
  id: `work-${n}`,
  title: `${singular[category]} ${String(n).padStart(2, '0')}`,
  category,
  description: '',
  media: '',
  shape,
})

export const works: Work[] = [
  slot(1, 'Promotional Videos', 'wide'),
  slot(2, 'Posters', 'tall'),
  slot(3, 'Graphic Designs', 'square'),
  slot(4, 'Posters', 'tall'),
  slot(5, 'Promotional Videos', 'wide'),
  slot(6, 'Graphic Designs', 'square'),
  slot(7, 'Other Materials', 'square'),
  slot(8, 'Graphic Designs', 'tall'),
  slot(9, 'Other Materials', 'wide'),
]

/* ---------------------------------------------------------------- TEAM */

export type Member = {
  id: string
  name: string
  position: string
  responsibilities: string
  photo: string
}

export const team: Member[] = Array.from({ length: 6 }, (_, i) => ({
  id: `member-${i + 1}`,
  name: '',
  position: '',
  responsibilities: '',
  photo: '',
}))

/* ------------------------------------------------------------- CONTACT */

export const contact = {
  email: '',
  phone: '',
  location: 'Universiti Sains Malaysia (USM)',
  socials: [
    { name: 'TikTok', url: '' },
    { name: 'Facebook', url: '' },
    { name: 'Threads', url: '' },
  ],
}

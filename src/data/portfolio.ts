export interface PreloaderLayer {
  label: string;
  gradient: string;
  textColor: string;
}

export interface NotepadRole {
  title: string;
  page: string;
}

export interface RoomCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  footnote: string;
  iconBg: string;
  iconLabel: string;
  previewType: 'portfolio' | 'quiz' | 'instagram' | 'press';
  imageUrl?: string;
}

export interface ClotheslinePrint {
  id: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  theme: 'dark' | 'light' | 'warm';
  caption: string;
  tilt: number;
}

export interface DoorConfig {
  id: string;
  navNum: string;
  label: string;
  plaque: string;
  tagline: string;
  intro: string;
  color: string;
  accentHex: string;
  type: 'cards' | 'clothesline';
  cards?: RoomCard[];
  prints?: ClotheslinePrint[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  range: string;
  step: string;
  role: string;
  place: string;
  bullets: string[];
  accentColor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
  sourceLabel: string;
  dateStamp: string;
}

export interface ProjectItem {
  id: string;
  folio: string;
  category: 'Web Dev' | 'AI & Tech' | 'Creator Tools';
  status: string;
  isPlaceholder: boolean;
  title: string;
  description: string;
  longDescription: string;
  stack: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  title: string;
  folio: string;
  badgeStyle: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Krishesh Pandey',
    firstName: 'Krishesh',
    handle: '@krisheshpandey',
    statusBadge: 'Independent Creator & Dev',
    location: 'Sonbhadra / Varanasi, India',
    school: 'Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra',
    portraitUrl: '/images/krishesh-portrait.jpg',
    instagramAvatarUrl: '/images/profile-instagram.jpg',
    quizPressUrl: '/images/tcs-quiz-news.jpg',
    instagramUrl: 'https://www.instagram.com/krisheshpandey/',
    email: 'hello@krisheshpandey.dev',
    githubUrl: 'https://github.com/',
    linkedinUrl: 'https://linkedin.com/',
    aboutParagraphs: [
      'I am Krishesh Pandey, a student-builder and digital creator from Sonbhadra, Uttar Pradesh, sharing my journey with a growing community of 13,000+ followers on Instagram under @krisheshpandey.',
      'I combine visual storytelling with hands-on web development — React, TypeScript, Tailwind CSS, and motion-rich interfaces — turning sketches into live, fast, responsive products.',
      'Recognized as State Runner-Up (2nd Place) in the TCS Rural IT Quiz at Banaras Hindu University, Varanasi, I bring strong foundations in AI, computing, and digital literacy to everything I build.',
      'From forts and landscapes to code and design, I believe good work is felt before it is noticed — built with intent, curiosity, and craft.',
    ],
  },

  preloaderLayers: [
    {
      label: 'Krishesh Pandey',
      gradient: 'from-[#22201E] to-[#121110]',
      textColor: 'text-[#EDE8DF]',
    },
    {
      label: 'Web development',
      gradient: 'from-[#1F3557] to-[#13223A]',
      textColor: 'text-[#DCE7F7]',
    },
    {
      label: 'Digital creation',
      gradient: 'from-[#4E3548] to-[#32202E]',
      textColor: 'text-[#F0E1EC]',
    },
    {
      label: 'IT Quiz & Tech',
      gradient: 'from-[#6D7D67] to-[#4E5C49]',
      textColor: 'text-[#EDF3EA]',
    },
    {
      label: 'UI/UX design',
      gradient: 'from-[#AE552B] to-[#873B18]',
      textColor: 'text-[#FBECE4]',
    },
    {
      label: 'Visuals & IG',
      gradient: 'from-[#C8B2AE] to-[#A6918D]',
      textColor: 'text-[#2D2422]',
    },
  ] satisfies PreloaderLayer[],

  notepadRoles: [
    { title: 'Web Developer', page: '01 / 05' },
    { title: 'Digital Creator', page: '02 / 05' },
    { title: 'UI/UX Designer', page: '03 / 05' },
    { title: 'IT Quiz Runner-Up', page: '04 / 05' },
    { title: 'Tech Explorer', page: '05 / 05' },
  ] satisfies NotepadRole[],

  abilityCard: {
    title: 'Krishesh Ability Card',
    subtitle: 'Creator · Student Achiever · Builder',
    stats: [
      { label: 'Instagram', value: '13K+' },
      { label: 'UP IT Quiz', value: '2nd' },
      { label: 'IG Posts', value: '18' },
    ],
    skills: [
      'React & TypeScript',
      'Tailwind CSS',
      'Scroll Motion UI',
      'AI & IT Fundamentals',
      'Instagram Storytelling',
      'Figma & Visuals',
    ],
    note: 'Honored with State 2nd Place in the TCS Rural IT Quiz at Banaras Hindu University (BHU), representing Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra.',
  },

  skillGroups: [
    {
      title: 'Frontend & Web',
      folio: 'STACK 01',
      badgeStyle: 'border-[#1E3F5A]/40 bg-[#1E3F5A]/10 text-[#1E3F5A]',
      items: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Vite', 'HTML / CSS'],
    },
    {
      title: 'Design & Motion',
      folio: 'STACK 02',
      badgeStyle: 'border-[#C4452B]/40 bg-[#C4452B]/10 text-[#C4452B]',
      items: ['UI/UX', 'Scroll Choreography', 'Branding', 'Figma', 'Visual Storytelling'],
    },
    {
      title: 'IT & AI Foundations',
      folio: 'STACK 03',
      badgeStyle: 'border-[#51634E]/40 bg-[#51634E]/10 text-[#51634E]',
      items: ['AI Fundamentals', 'Computing', 'Internet Tech', 'Digital Literacy', 'Quiz Mastery'],
    },
  ] satisfies SkillGroup[],

  achievement: {
    imageUrl: '/images/tcs-quiz-news.jpg',
    title: 'TCS Rural IT Quiz — State Runner-Up',
    sourceName: 'Gaon Giraw News · Varanasi',
    badge: 'STATE 2ND · BHU',
    school: 'Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra',
    organization: 'TCS Rural IT Quiz · BHU Varanasi',
    description:
      'Secured 2nd Place across Uttar Pradesh at Banaras Hindu University, Varanasi, representing Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra. Competed in Artificial Intelligence, Internet technologies, and modern computing against top students from across the state.',
    topics: ['Artificial Intelligence', 'Internet & Computing', 'Digital Tech', 'Problem Solving'],
    subtitle: 'State Honor · October 2026',
    sourceUrl: 'https://www.instagram.com/krisheshpandey/',
  },

  gallery: [
    {
      id: 'ig-avatar',
      title: '@krisheshpandey Avatar',
      caption: 'Public profile visual from @krisheshpandey on Instagram — 13.1K followers.',
      imageUrl: '/images/profile-instagram.jpg',
      sourceLabel: 'Instagram',
      dateStamp: '13.1K FOLLOWERS',
    },
    {
      id: 'portrait-suit',
      title: 'Editorial Studio Portrait',
      caption: 'Signature monochrome editorial portrait.',
      imageUrl: '/images/krishesh-portrait.jpg',
      sourceLabel: 'Portfolio',
      dateStamp: 'STUDIO SHOT',
    },
    {
      id: 'bhu-press',
      title: 'TCS Rural IT Quiz — BHU',
      caption: 'Press coverage from the UP state-level IT Quiz ceremony at BHU, Varanasi.',
      imageUrl: '/images/tcs-quiz-news.jpg',
      sourceLabel: 'Press',
      dateStamp: 'OCT 2026',
    },
    {
      id: 'fort-vijaygarh',
      title: 'Vijaygarh Fort',
      caption: 'Dark photography at Vijaygarh Fort — part of the @krisheshpandey visual series.',
      sourceLabel: 'Instagram',
      dateStamp: 'DARK PHOTOGRAPHY',
    },
  ] satisfies GalleryItem[],

  projects: [
    {
      id: 'interactive-door-studio',
      folio: 'P-01',
      category: 'Web Dev',
      status: 'Live',
      isPlaceholder: false,
      title: 'Interactive Door Studio Portfolio',
      description:
        'Motion-rich personal portfolio with 3D doors, spiral notepad, and scroll-arranged polaroids built with React 19, TypeScript, Tailwind v4, and Framer Motion.',
      longDescription:
        'A tactile, paper-and-ink themed portfolio experience featuring interactive doors, a flipping role notepad, scroll-driven polaroid grids, and a pull-cord theme switch. Crafted for @krisheshpandey with performance and accessibility in mind.',
      stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Vite'],
      repoUrl: 'https://github.com/',
    },
    {
      id: 'rural-it-quiz-arena',
      folio: 'P-02',
      category: 'AI & Tech',
      status: 'Concept',
      isPlaceholder: true,
      title: 'Rural IT Quiz Arena',
      description:
        'AI, computing, and digital-tech prep deck inspired by the TCS Rural IT Quiz — timed rounds, rapid-fire trivia, and sharp fundamentals.',
      longDescription:
        'Inspired by competing at BHU Varanasi in the TCS Rural IT Quiz. Designed for rapid-fire IT trivia, timed rounds, and strong tech fundamentals across AI, internet technologies, and computing.',
      stack: ['React', 'TypeScript', 'Gamification UX'],
    },
    {
      id: 'ig-storytelling-kit',
      folio: 'P-03',
      category: 'Creator Tools',
      status: 'Concept',
      isPlaceholder: true,
      title: 'Instagram Storytelling Kit',
      description:
        'A creator toolkit for aesthetic reels, framing, and consistent visual identity for the @krisheshpandey community.',
      longDescription:
        'A set of templates, framing guides, and motion presets to keep a consistent aesthetic across reels and posts for the 13K+ @krisheshpandey audience.',
      stack: ['Design Systems', 'Motion', 'Brand Identity'],
    },
  ] satisfies ProjectItem[],

  doors: [
    {
      id: 'web-dev',
      navNum: '02',
      label: 'Web Development',
      plaque: 'WEB DEVELOPER',
      tagline: 'END TO END, FROM SKETCH TO LIVE SITE',
      intro:
        'Interactive web interfaces, motion-rich portfolios, and fast responsive products built from the ground up with React, TypeScript, and modern CSS.',
      color: '#1E314D',
      accentHex: '#2E4C78',
      type: 'cards',
      cards: [
        {
          id: 'folio-engine',
          tag: 'WEB APP · PORTFOLIO',
          title: 'Interactive Door Studio',
          subtitle: '3D portal & tactile spiral-notepad portfolio',
          description:
            'Built with React 19, TypeScript, Tailwind CSS v4, and Framer Motion — featuring a live pull-cord theme switch, flipping role pad, and interactive project rooms.',
          footnote: 'Live on localhost · Crafted for @krisheshpandey',
          iconBg: 'bg-[#1E314D]',
          iconLabel: 'KP',
          previewType: 'portfolio',
          imageUrl: '/images/krishesh-portrait.jpg',
        },
        {
          id: 'it-quiz-arena',
          tag: 'EDTECH · QUIZ APP',
          title: 'Rural IT Quiz Arena',
          subtitle: 'AI, computing & digital tech prep deck',
          description:
            'Inspired by competing at BHU Varanasi in the TCS Rural IT Quiz — designed for rapid-fire IT trivia, timed rounds, and sharp tech fundamentals.',
          footnote: 'Inspired by UP State 2nd Rank · BHU',
          iconBg: 'bg-[#2E5440]',
          iconLabel: 'IT',
          previewType: 'quiz',
          imageUrl: '/images/tcs-quiz-news.jpg',
        },
      ],
    },
    {
      id: 'it-quiz',
      navNum: '03',
      label: 'IT Quiz & Tech',
      plaque: 'IT QUIZ 2ND',
      tagline: 'STATE RUNNER-UP AT BHU VARANASI',
      intro:
        'Recognized across Uttar Pradesh at Banaras Hindu University (BHU) in the TCS Rural IT Quiz, covering AI, digital computing, and emerging tech.',
      color: '#51634E',
      accentHex: '#698066',
      type: 'cards',
      cards: [
        {
          id: 'tcs-bhu',
          tag: 'STATE HONOR · OCT 2026',
          title: 'TCS Rural IT Quiz',
          subtitle: '2nd Place in Uttar Pradesh at BHU',
          description:
            'Represented Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra against top students across UP in Artificial Intelligence, Internet, and computing.',
          footnote: 'Featured in Gaon Giraw News · Varanasi',
          iconBg: 'bg-[#51634E]',
          iconLabel: '2ND',
          previewType: 'press',
          imageUrl: '/images/tcs-quiz-news.jpg',
        },
        {
          id: 'ai-foundations',
          tag: 'CORE FOCUS · TECH',
          title: 'AI & Modern Computing',
          subtitle: 'Building practical digital literacy & code',
          description:
            'Combining analytical quiz mastery with hands-on web development, interactive UI engineering, and modern AI workflows.',
          footnote: 'Continuous learning · Sonbhadra, UP',
          iconBg: 'bg-[#2C3E50]',
          iconLabel: 'AI',
          previewType: 'quiz',
        },
      ],
    },
    {
      id: 'creator-ig',
      navNum: '04',
      label: 'Creator & IG',
      plaque: 'CREATOR · IG',
      tagline: '@KRISHESHPANDEY · 13K+ COMMUNITY',
      intro:
        'Digital storytelling, aesthetic reels, and visual identity shared with over 13,000 followers on Instagram under @krisheshpandey.',
      color: '#463142',
      accentHex: '#62435C',
      type: 'cards',
      cards: [
        {
          id: 'ig-profile-card',
          tag: 'INSTAGRAM · 13K+ FOLLOWERS',
          title: 'KRISHESH PANDEY🦋',
          subtitle: '@krisheshpandey · 18 Posts · 65 Following',
          description:
            'Curating high-engagement visual posts and reels on Instagram. Connect directly via @krisheshpandey for creative collabs and brand stories.',
          footnote: 'Public profile verified · #krisheshpandey🦋',
          iconBg: 'bg-[#7A3555]',
          iconLabel: 'IG',
          previewType: 'instagram',
          imageUrl: '/images/profile-instagram.jpg',
        },
      ],
    },
    {
      id: 'visual-gallery',
      navNum: '05',
      label: 'Visuals & Prints',
      plaque: 'VISUAL GALLERY',
      tagline: 'PORTRAITS, PRESS & INSTAGRAM MOMENTS',
      intro:
        'Each moment hangs on its own line: scroll to walk along the gallery, click any print to inspect it up close.',
      color: '#8C4626',
      accentHex: '#AC5933',
      type: 'clothesline',
      prints: [
        {
          id: 'print-suit',
          title: 'Editorial Studio Portrait',
          subtitle: 'KRISHESH PANDEY · MONOCHROME',
          imageUrl: '/images/krishesh-portrait.jpg',
          theme: 'light',
          caption: 'Signature studio suit portrait — clean monochrome editorial framing.',
          tilt: -2.2,
        },
        {
          id: 'print-ig-avatar',
          title: '@krisheshpandey Avatar',
          subtitle: '13K+ FOLLOWERS · INSTAGRAM',
          imageUrl: '/images/profile-instagram.jpg',
          theme: 'dark',
          caption: 'Public profile visual from @krisheshpandey on Instagram.',
          tilt: 1.8,
        },
        {
          id: 'print-bhu',
          title: 'TCS Rural IT Quiz — BHU',
          subtitle: 'STATE 2ND PLACE · OCT 2026',
          imageUrl: '/images/tcs-quiz-news.jpg',
          theme: 'warm',
          caption: 'Press coverage from the UP state-level IT Quiz ceremony at BHU, Varanasi.',
          tilt: -1.5,
        },
        {
          id: 'print-manifesto',
          title: 'Craft & Curiosity',
          subtitle: 'SONBHADRA → WEB STUDIO',
          theme: 'dark',
          caption: 'Good design is felt before it is noticed — built with intent.',
          tilt: 2.4,
        },
      ],
    },
  ] satisfies DoorConfig[],

  timeline: [
    {
      id: 't1',
      year: '2026',
      range: 'OCT 2026 — NOW',
      step: '01 / 04',
      role: 'State IT Quiz Runner-Up & Builder',
      place: 'BHU, Varanasi · TCS Rural IT Quiz',
      accentColor: '#76916E',
      bullets: [
        'Secured 2nd Place across Uttar Pradesh at Banaras Hindu University (BHU) representing Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra.',
        'Building interactive web portfolios and modern React/TypeScript interfaces.',
      ],
    },
    {
      id: 't2',
      year: '2026',
      range: '2025 — 2026',
      step: '02 / 04',
      role: 'Digital Creator (@krisheshpandey)',
      place: 'Instagram · 13K+ Community',
      accentColor: '#C46840',
      bullets: [
        'Built an organic Instagram community of 13K+ followers with curated reels and visual storytelling.',
        'Focused on sharp framing, aesthetic consistency, and memorable personal branding.',
      ],
    },
    {
      id: 't3',
      year: '2025',
      range: '2024 — 2025',
      step: '03 / 04',
      role: 'UI/UX & Frontend Exploration',
      place: 'Self-Taught · Remote',
      accentColor: '#4E6B8F',
      bullets: [
        'Learned modern HTML, CSS, JavaScript, React, and Tailwind CSS alongside motion choreography.',
        'Turned design concepts into responsive interactive web experiences.',
      ],
    },
    {
      id: 't4',
      year: '2024',
      range: '2023 — 2024',
      step: '04 / 04',
      role: 'Computer Science & IT Foundations',
      place: 'Jai Prakash Narayan Sarvodaya Vidyalaya, Sonbhadra',
      accentColor: '#9C7E54',
      bullets: [
        'Developed strong foundations in computer fundamentals, AI awareness, and internet technologies.',
        'Laid the groundwork for state-level IT quiz competitions and software building.',
      ],
    },
  ] satisfies TimelineEntry[],
};

export interface NavItem {
  label: string;
  path: string;
}

export interface FocusArea {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  programSlug: string;
  layoutVariant: 'tall' | 'wide' | 'square';
}

export interface Program {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  objectives: string[];
  targetCommunities: string;
  activities: string[];
  expectedOutcomes: string[];
  relatedProjects: string[];
  image: string;
  imageAlt: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  note: string;
  isPlaceholder: boolean;
}

export interface Initiative {
  id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  slug: string;
}

export interface Story {
  id: string;
  slug: string;
  category: 'Featured Story' | 'Community Voices' | 'Interview' | 'Project Update' | 'Climate Education';
  headline: string;
  intro: string;
  author: string;
  roleOrCommunity: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  content: string[];
  isPlaceholder?: boolean;
}

export const SITE_META = {
  name: 'Climate For Her',
  tagline: 'Empowering Women. Transforming Our Climate.',
  description:
    'Building a future where women and girls are not only part of the climate conversation, but are leading the solutions that shape our planet.',
  contact: {
    email: 'climateforher1@gmail.com',
    phone: '+251 935 443 439',
    address: 'Addis Ababa, Ethiopia (Field work: Afar & Somali regions)',
    hours: 'Monday – Friday, 9:00 AM – 5:00 PM',
  },
  social: [
    { label: 'Telegram', href: 'https://t.me/climateforher' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/climate-for-her' },
    { label: 'WhatsApp', href: 'https://chat.whatsapp.com/DyszznFEeA27RXtDh1Hulf' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@climate.for.her' },
    { label: 'Instagram', href: 'https://www.instagram.com/climate.for.her' },
    { label: 'X', href: 'https://x.com/climateforher' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Work', path: '/our-work' },
  { label: 'Our Impact', path: '/our-impact' },
  { label: 'Get Involved', path: '/get-involved' },
  { label: 'Contact', path: '/contact' },
];

export const MISSION_VISION = {
  notice: '',
  mission: {
    title: 'Our Mission',
    statement:
      "To reduce the double harm of climate change on women, and to strengthen women's leadership, skills and livelihoods in environmental protection.",
  },
  vision: {
    title: 'Our Vision',
    statement:
      'Rural women lead climate solutions and have a seat where climate decisions are made.',
  },
};

export const LEADERSHIP = {
  founders: ['Bezawit Samuel Dea (Chairperson)', 'Mikiyas Fikade'],
  board: ['Dibora Eyasu', 'Biruk Emikulu', 'Samuel', 'Yared Ayele', 'Robera'],
  management: [
    { role: 'Manager / CEO', name: 'Bezawit Samuel Dea' },
    { role: 'Secretary', name: 'Lamrot' },
  ],
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'climate-education',
    title: 'Climate Education',
    summary:
      'Practical environmental literacy workshops and school-to-community learning circles tailored for women and young girls.',
    image: '/images/climate-education.jpg',
    imageAlt: 'Woman educator leading an outdoor climate and soil workshop',
    programSlug: 'climate-education',
    layoutVariant: 'wide',
  },
  {
    id: 'womens-leadership',
    title: "Women's Leadership",
    summary:
      'Mentorship, civic advocacy training, and governance support so women lead local and regional climate decisions.',
    image: '/images/womens-leadership.jpg',
    imageAlt: 'Bezawit Samuel Dea, Founder and CEO of Climate for Her',
    programSlug: 'womens-climate-leadership',
    layoutVariant: 'tall',
  },

  {
    id: 'environmental-conservation',
    title: 'Environmental Conservation',
    summary:
      'Community-led reforestation, watershed protection, and biodiversity stewardship rooted in local ecological knowledge.',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Hands holding a young green seedling in rich soil',
    programSlug: 'environmental-conservation',
    layoutVariant: 'square',
  },
  {
    id: 'climate-resilience',
    title: 'Climate Resilience',
    summary:
      'Water harvesting, clean energy access, and adaptive planning that protect vulnerable households from climate shocks.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Solar panels installed in a sunlit rural landscape',
    programSlug: 'community-resilience',
    layoutVariant: 'wide',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment',
    summary:
      'Intergenerational coalitions uniting elders, mothers, and youth to build shared stewardship and lasting local action.',
    image: '/images/youth-empowerment.jpg',
    imageAlt: 'Young people standing together beneath green trees in conversation',
    programSlug: 'youth-engagement',
    layoutVariant: 'square',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'women-reached',
    label: 'Women & Girls Reached',
    value: 1250,
    suffix: '+',
    note: 'Placeholder metric — awaiting verified organizational data',
    isPlaceholder: true,
  },
  {
    id: 'communities',
    label: 'Communities Supported',
    value: 18,
    suffix: '',
    note: 'Placeholder metric — awaiting verified organizational data',
    isPlaceholder: true,
  },
  {
    id: 'trainings',
    label: 'Training Sessions Conducted',
    value: 64,
    suffix: '+',
    note: 'Placeholder metric — awaiting verified organizational data',
    isPlaceholder: true,
  },
  {
    id: 'initiatives',
    label: 'Environmental Initiatives',
    value: 24,
    suffix: '',
    note: 'Placeholder metric — awaiting verified organizational data',
    isPlaceholder: true,
  },
];

export const FEATURED_INITIATIVES: Initiative[] = [
  {
    id: 'init-1',
    title: 'Grassroots Women to COP32 (WATCH NOW Campaign)',
    location: 'Afar & Somali Regions, Ethiopia',
    category: 'Climate Resilience & Advocacy',
    description:
      'January–November 2027: 200–300 rural women and youth take part in local environmental action, 250 households receive resilience kits, and 20 rural women leaders represent their communities at COP32 in Addis Ababa.',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Freshly harvested produce and greenery in an agricultural field',
    slug: 'sustainable-agriculture-livelihoods',
  },
  {
    id: 'init-2',
    title: 'Girls Climate Leadership Fellowship',
    location: 'Addis Ababa, Ethiopia',
    category: 'Climate Education',
    description:
      'A cohort-based learning and mentorship program preparing young women to lead environmental clubs and local advocacy.',
    image: '/images/girls-leadership-fellowship.jpg',
    imageAlt: 'Young women and youth leaders collaborating around a meeting table in Addis Ababa',
    slug: 'womens-climate-leadership',
  },
  {
    id: 'init-3',
    title: 'Clean Energy & Water Resilience Hubs',
    location: 'Currently working at Afar',
    category: 'Climate Resilience',
    description:
      'Community-managed solar micro-stations and rainwater harvesting systems reducing daily labor burdens on women.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Lush green landscape under clear sky representing clean energy and nature',
    slug: 'community-resilience',
  },
];

export const STORIES: Story[] = [
  {
    id: 'story-1',
    slug: 'why-gender-equity-is-climate-strategy',
    category: 'Featured Story',
    headline: 'Why Gender Equity Is Not a Footnote—It Is Climate Strategy',
    intro:
      'When women are excluded from environmental decision-making, communities lose half their adaptive capacity. Here is how local leadership changes outcomes.',
    author: 'Climate For Her Editorial',
    roleOrCommunity: 'Proposed Editorial Essay (Placeholder)',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Portrait of a woman outdoors in natural light',
    isPlaceholder: true,
    content: [
      'Across regions most affected by shifting rainfall, soil degradation, and rising temperatures, women are often the primary stewards of household water, food production, and fuel. Yet their voices remain underrepresented in formal climate planning.',
      'This editorial space is prepared for Climate For Her’s flagship perspective pieces, field dispatches, and research summaries. Once verified organizational stories and consented community interviews are provided, they will replace this placeholder.',
      'Our approach centers on three principles: listening to lived experience, investing in practical local skills, and ensuring women hold decision-making authority in every initiative.',
    ],
  },
  {
    id: 'story-2',
    slug: 'community-seed-banks-and-local-knowledge',
    category: 'Community Voices',
    headline: 'Preserving Native Seeds Through Women-Led Cooperatives',
    intro:
      'A look at how cooperative seed saving strengthens biodiversity and protects harvests against unpredictable seasons.',
    author: '[Contributor Name — With Consent]',
    roleOrCommunity: '[Community Partner — Placeholder]',
    publishedAt: '2026-10-29',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Golden agricultural field at sunset',
    isPlaceholder: true,
    content: [
      'Biodiversity begins in the soil and in the hands of those who cultivate it season after season. Women-led seed cooperatives preserve drought-tolerant varieties that commercial markets often overlook.',
      'This article template is ready for consented community voices, field photography, and direct quotes from program participants.',
    ],
  },
  {
    id: 'story-3',
    slug: 'youth-climate-circles-in-local-schools',
    category: 'Climate Education',
    headline: 'Inside Our Youth Climate Circles: Learning by Doing',
    intro:
      'How hands-on ecological workshops help young girls connect classroom science to neighborhood conservation.',
    author: 'Climate For Her Program Team',
    roleOrCommunity: 'Education Initiative (Placeholder)',
    publishedAt: '2026-10-12',
    readTime: '3 min read',
    image:
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Young people gathered together outdoors',
    isPlaceholder: true,
    content: [
      'Environmental education becomes transformative when students can test soil health, map local water sources, and design small-scale greening projects.',
      'This placeholder story demonstrates the magazine-style reading experience for Climate For Her’s educational dispatches.',
    ],
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    slug: 'climate-education',
    title: 'Climate Education',
    subtitle: 'Building ecological literacy from classrooms to community halls',
    overview:
      'Accessible, culturally grounded climate education designed to demystify environmental science and equip women and girls with actionable knowledge.',
    objectives: [
      'Increase climate literacy among women and adolescent girls.',
      'Connect local environmental changes to practical household and community solutions.',
      'Train local female educators as long-term knowledge multipliers.',
    ],
    targetCommunities: 'Rural and peri-urban women, secondary school girls, and local educators.',
    activities: [
      'Interactive community workshops on soil, water, and waste stewardship.',
      'School-based Girls Climate Circles.',
      'Multilingual visual toolkits and radio/print learning guides.',
    ],
    expectedOutcomes: [
      'Greater confidence among participants to engage in local environmental planning.',
      'Adoption of everyday conservation practices at household level.',
    ],
    relatedProjects: ['Girls Climate Leadership Fellowship'],
    image: '/images/climate-education.jpg',
    imageAlt: 'Woman educator leading an outdoor climate and soil workshop',
  },
  {
    id: 'prog-2',
    slug: 'womens-climate-leadership',
    title: "Women's Climate Leadership",
    subtitle: 'Advancing women into environmental governance and decision-making',
    overview:
      'Leadership development, public speaking, and policy advocacy training so women shape climate agendas at every level.',
    objectives: [
      'Strengthen women’s representation in local environmental committees.',
      'Build a peer-mentorship network of emerging female climate advocates.',
    ],
    targetCommunities: 'Emerging women leaders, community organizers, and youth advocates.',
    activities: [
      'Leadership & civic advocacy bootcamps.',
      'Mentorship pairings with environmental practitioners.',
      'Community climate dialogues with local decision-makers.',
    ],
    expectedOutcomes: [
      'Increased female participation in local resource governance.',
      'Community-led proposals adopted by municipal or regional bodies.',
    ],
    relatedProjects: ['Girls Climate Leadership Fellowship'],
    image: '/images/womens-leadership.jpg',
    imageAlt: 'Bezawit Samuel Dea, Founder and CEO of Climate for Her',
  },
  {
    id: 'prog-3',
    slug: 'environmental-conservation',
    title: 'Environmental Conservation',
    subtitle: 'Community-stewarded ecosystems, forests, and watersheds',
    overview:
      'Protecting biodiversity and restoring degraded landscapes through women-led tree nurseries, watershed care, and habitat protection.',
    objectives: [
      'Restore native tree cover and prevent soil erosion.',
      'Protect local water catchments through community stewardship.',
    ],
    targetCommunities: 'Watershed communities, women’s cooperatives, and rural households.',
    activities: [
      'Native tree nursery establishment and management.',
      'Riparian buffer restoration and watershed monitoring.',
    ],
    expectedOutcomes: [
      'Improved soil stability and local biodiversity.',
      'Sustained community ownership of restored ecosystems.',
    ],
    relatedProjects: ['Women-Led Agroforestry & Soil Restoration'],
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Hands holding a young green seedling',
  },
  {
    id: 'prog-4',
    slug: 'sustainable-agriculture-livelihoods',
    title: 'Sustainable Agriculture & Livelihoods',
    subtitle: 'Regenerative farming and green income pathways',
    overview:
      'Supporting women farmers to transition toward climate-resilient crops, organic soil care, and sustainable value chains.',
    objectives: [
      'Improve crop resilience against erratic rainfall and heat.',
      'Strengthen women’s economic independence through green enterprises.',
    ],
    targetCommunities: 'Smallholder women farmers and rural cooperatives.',
    activities: [
      'Agroforestry and composting demonstrations.',
      'Seed-saving collectives and cooperative market linkages.',
    ],
    expectedOutcomes: [
      'More stable yields and diversified household income.',
      'Reduced reliance on chemical inputs.',
    ],
    relatedProjects: ['Women-Led Agroforestry & Soil Restoration'],
    image: '/images/sustainable-agriculture.jpg',
    imageAlt: 'Woman farmer planting green seedlings in rich soil at sunrise',
  },
  {
    id: 'prog-5',
    slug: 'community-resilience',
    title: 'Community Resilience',
    subtitle: 'Clean energy, water security, and climate adaptation',
    overview:
      'Practical infrastructure and preparedness initiatives that reduce climate vulnerability and daily time burdens on women.',
    objectives: [
      'Expand access to clean, decentralized energy and safe water.',
      'Build community-level preparedness for climate-related disruptions.',
    ],
    targetCommunities: 'Climate-vulnerable households and off-grid communities.',
    activities: [
      'Solar lighting and clean cooking demonstrations.',
      'Rainwater harvesting and community resilience mapping.',
    ],
    expectedOutcomes: [
      'Reduced time spent gathering fuel and water.',
      'Greater household readiness for extreme weather.',
    ],
    relatedProjects: ['Clean Energy & Water Resilience Hubs'],
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Solar panels in sunlit landscape',
  },
  {
    id: 'prog-6',
    slug: 'youth-engagement',
    title: 'Youth Engagement',
    subtitle: 'Preparing the next generation of environmental stewards',
    overview:
      'Engaging young women and students in hands-on conservation, storytelling, and peer-led climate action.',
    objectives: [
      'Cultivate early environmental stewardship among youth.',
      'Create pathways from school clubs to community leadership.',
    ],
    targetCommunities: 'Young women aged 15–24, students, and youth networks.',
    activities: [
      'Youth climate innovation labs and nature walks.',
      'Peer storytelling and digital advocacy workshops.',
    ],
    expectedOutcomes: [
      'Active youth-led local greening initiatives.',
      'Stronger intergenerational collaboration.',
    ],
    relatedProjects: ['Girls Climate Leadership Fellowship'],
    image: '/images/youth-empowerment.jpg',
    imageAlt: 'Young people standing together beneath green trees in conversation',
  },
];

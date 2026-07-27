// ─── SOLO LEVELING RPG DATA MODEL ───
// Canonical data source for v2 redesign
// See docs/architecture/data-model.md for full spec

export interface HunterProfile {
  playerName: string;
  rank: 'S' | 'A' | 'B' | 'C' | 'D' | 'E';
  class: string;
  hunterId: string;
  yearsActive: number;
  dungeonsCleared: number;
  techMastered: number;
  guild: string;
  location: string;
  availability: 'open-to-work' | 'open-to-freelance' | 'employed';
  avatarPath: string;
  resumePath: string;
  socials: {
    linkedin: string;
    github: string;
    email: string;
  };
  tagline: string;
}

export interface StatSkill {
  name: string;
  proficiency: number;
  icon: string;
}

export interface StatCategory {
  statName: string;
  realName: string;
  proficiency: number;
  skills: StatSkill[];
  windowVariant?: 'default' | 'quest' | 'alert';
}

export type QuestDifficulty = 'S' | 'A' | 'B' | 'C' | 'D';
export type QuestCategory = 'Full Stack' | 'AI' | 'Mobile' | 'Backend';

export interface Quest {
  questName: string;
  realTitle: string;
  questDescription: string;
  realDescription: string;
  runes: string[];
  difficulty: QuestDifficulty;
  category: QuestCategory;
  link?: string;
  size: 'lg' | 'md' | 'sm';
  clearedAt?: string;
}

export type RankTier = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface RankFeat {
  deed: string;
  realDeed: string;
  metric?: string;
}

export interface RankAdvancement {
  rank: RankTier;
  title: string;
  realTitle: string;
  guild: string;
  period: string;
  feats: RankFeat[];
  position: 'left' | 'right';
}

export interface HunterLore {
  origin: string;
  realBio: string;
  specializations: string[];
  currentQuest: string;
  trait: string;
}

export interface PartyInvite {
  questPrompt: string;
  realHeading: string;
  inviteMessage: string;
  formFields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
  };
  submitLabel: string;
  successMessage: {
    title: string;
    body: string;
  };
}

export interface NavLink {
  rpgLabel: string;
  realLabel: string;
  href: string;
  order: number;
}

export interface SoundConfig {
  showKoreanSubtitle: boolean;
  soundDepth: 'full' | 'minimal' | 'none';
  storageKey: string;
  defaultMuted: boolean;
  assets: {
    tick: string;
    confirm: string;
    portal: string;
    arise: string;
    complete: string;
    ambient: string;
  };
}

// ─── DATA ───

export const hunterProfile: HunterProfile = {
  playerName: 'Sai Harshith Vanga',
  rank: 'S',
  class: 'Full Stack AI Developer',
  hunterId: 'SL-HNT-042',
  yearsActive: 2,
  dungeonsCleared: 6,
  techMastered: 15,
  guild: 'Viprata Software Services',
  location: 'Hyderabad, India',
  availability: 'open-to-work',
  avatarPath: '/images/sai-solo-leveling.jpg',
  resumePath: '/resume.pdf',
  socials: {
    linkedin: 'https://linkedin.com/in/sai-harshith-vanga-a38014229',
    github: 'https://github.com/Sai-Harshith-15',
    email: 'saiharshith.vanga15@gmail.com',
  },
  tagline:
    'I build production AI systems — agentic workflows, RAG pipelines, and full-stack applications. Currently shipping at Viprata Software. Open to freelance & full-time.',
};

export const statCategories: StatCategory[] = [
  {
    statName: 'Frontend Arts',
    realName: 'Frontend Technologies',
    proficiency: 85,
    skills: [
      { name: 'React', proficiency: 90, icon: 'react' },
      { name: 'Next.js', proficiency: 80, icon: 'nextjs' },
      { name: 'TypeScript', proficiency: 85, icon: 'typescript' },
      { name: 'Tailwind CSS', proficiency: 90, icon: 'tailwind' },
    ],
  },
  {
    statName: 'Mobile Forging',
    realName: 'Mobile Development',
    proficiency: 70,
    skills: [{ name: 'Flutter', proficiency: 75, icon: 'flutter' }],
  },
  {
    statName: 'Backend Engineering',
    realName: 'Backend Technologies',
    proficiency: 80,
    skills: [
      { name: 'Python', proficiency: 85, icon: 'python' },
      { name: 'FastAPI', proficiency: 80, icon: 'fastapi' },
      { name: 'Django', proficiency: 75, icon: 'django' },
      { name: 'Node.js', proficiency: 70, icon: 'nodejs' },
    ],
  },
  {
    statName: 'Data Storage',
    realName: 'Database Technologies',
    proficiency: 75,
    skills: [
      { name: 'PostgreSQL', proficiency: 80, icon: 'postgresql' },
      { name: 'MongoDB', proficiency: 70, icon: 'mongodb' },
      { name: 'Redis', proficiency: 65, icon: 'redis' },
    ],
  },
  {
    statName: 'AI & Agentic Systems',
    realName: 'AI & Machine Learning',
    proficiency: 80,
    skills: [
      { name: 'LangChain', proficiency: 80, icon: 'langchain' },
      { name: 'CrewAI', proficiency: 75, icon: 'crewai' },
      { name: 'OpenAI', proficiency: 85, icon: 'openai' },
      { name: 'RAG Pipelines', proficiency: 80, icon: 'rag' },
    ],
  },
  {
    statName: 'Infrastructure',
    realName: 'DevOps & Infrastructure',
    proficiency: 75,
    skills: [
      { name: 'Docker', proficiency: 80, icon: 'docker' },
      { name: 'AWS', proficiency: 65, icon: 'aws' },
      { name: 'Kubernetes', proficiency: 60, icon: 'kubernetes' },
      { name: 'GitHub Actions', proficiency: 75, icon: 'github-actions' },
      { name: 'Azure', proficiency: 65, icon: 'azure' },
    ],
  },
];

export const questLog: Quest[] = [
  {
    questName: 'The Wearable Citadel',
    realTitle: 'Multi-Device Wearable Health Platform',
    questDescription:
      'Connected three artifact types (Ring, Watch, Scale) to a unified mana network. Processed 100K+ daily energy signatures with sub-500ms sync latency.',
    realDescription:
      'IoT health platform connecting Smart Ring, Watch & Body Fat Scale. 100K+ daily telemetry events, sub-500ms sync latency.',
    runes: ['Flutter', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    difficulty: 'S',
    category: 'Full Stack',
    size: 'lg',
    clearedAt: '2025-Q1',
  },
  {
    questName: 'Sanctum of Healing',
    realTitle: '24/7 Healthcare & Clinic Management',
    questDescription:
      'Restored order to a chaotic healing temple. Implemented role-based access for 6 staff classes. Celery spirit-orchestration for async rituals.',
    realDescription:
      'Role-based hospital platform automating full patient journey for 6 staff roles. Celery + RabbitMQ async workflows.',
    runes: ['Django', 'React', 'PostgreSQL', 'Celery', 'Azure'],
    difficulty: 'A',
    category: 'Full Stack',
    size: 'md',
    clearedAt: '2024-Q4',
  },
  {
    questName: 'The Vault of Compliance',
    realTitle: 'RBI-Compliant Loan Platform',
    questDescription:
      'Navigated the 45-point regulatory labyrinth. Real-time credit-scrying across 30+ banking houses. Zero-trust barrier erected.',
    realDescription:
      'Digital loan marketplace with real-time CIBIL checks across 30+ banks. Zero-trust Azure security, 45-point compliance.',
    runes: ['Django', 'React', 'Azure', 'PostgreSQL'],
    difficulty: 'A',
    category: 'Full Stack',
    size: 'md',
    clearedAt: '2024-Q3',
  },
  {
    questName: 'The Agent Collective',
    realTitle: 'AI Agent Workflow System',
    questDescription:
      'Bound six autonomous spirits into a layered intelligence lattice. Processed 1,000+ ancient texts through the RAG pipeline.',
    realDescription:
      'Multi-agent AI system with 6-layer RAG pipeline. CrewAI orchestration with LangSmith observability. 1,000+ documents processed.',
    runes: ['CrewAI', 'FastAPI', 'Pinecone', 'OpenAI'],
    difficulty: 'S',
    category: 'AI',
    size: 'sm',
    clearedAt: '2025-Q1',
  },
  {
    questName: 'The Twin Markets',
    realTitle: 'E-Commerce Platform',
    questDescription:
      'Deployed to both major merchant realms (Play Store & App Store). Four-role architecture with Stripe treasure-flow.',
    realDescription:
      'Cross-platform app with 4-role architecture. Stripe payments, real-time tracking, deployed to Play Store & App Store.',
    runes: ['Flutter', 'Firebase', 'Stripe'],
    difficulty: 'B',
    category: 'Mobile',
    size: 'sm',
    clearedAt: '2024-Q3',
  },
];

export const rankHistory: RankAdvancement[] = [
  {
    rank: 'S',
    title: 'S-Rank Awakening',
    realTitle: 'Full Stack AI Developer',
    guild: 'Viprata Software Services',
    period: 'Oct 2024 — Present',
    feats: [
      {
        deed: 'Architected 6+ dungeon-grade AI applications',
        realDeed: 'Architected 6+ AI-powered production applications across Healthcare, Finance, and IoT domains',
        metric: '6+ projects',
      },
      {
        deed: 'Bound autonomous spirits into agent collectives — cut divination time by 60%',
        realDeed: 'Built multi-agent workflows with LangChain and CrewAI — automated document processing, cutting manual analysis time by 60%',
        metric: '60% reduction',
      },
      {
        deed: 'Engineered BLE energy pipeline — 100,000+ daily signatures from 3 artifact types',
        realDeed: 'Engineered BLE IoT pipeline ingesting 100,000+ daily telemetry events from 3 wearable device categories',
        metric: '100K+ daily events',
      },
      {
        deed: 'Containerized all sanctums with zero-downtime rituals',
        realDeed: 'Containerized production stacks with Docker, Nginx, Azure — zero-downtime CI/CD with automated rollback',
      },
    ],
    position: 'left',
  },
  {
    rank: 'A',
    title: 'A-Rank Apprentice',
    realTitle: 'Flutter Developer Intern',
    guild: 'Monosage Pvt Ltd',
    period: 'Mar 2024 — Sep 2024',
    feats: [
      {
        deed: 'Forged 2 complete mobile artifacts, deployed to both major realms',
        realDeed: 'Built and launched 2 complete production apps (E-Commerce & Employee Training) to Play Store and App Store within 6 months',
        metric: '2 apps launched',
      },
      {
        deed: 'Wove real-time communication magic for 200+ active seekers',
        realDeed: 'Delivered real-time group chat and live video conferencing powering 200+ active users in production',
        metric: '200+ users',
      },
      {
        deed: 'Reduced artifact instability by 30% across 4 release cycles',
        realDeed: 'Reduced app crash rate by 30% through structured QA handoffs and Flutter package research across 4 release cycles',
        metric: '30% fewer crashes',
      },
    ],
    position: 'right',
  },
];

export const hunterLore: HunterLore = {
  origin:
    "A dual-class Hunter operating at the boundary of traditional full-stack engineering and agentic AI. Summons autonomous spirits (LLMs) that orchestrate workflows, query ancient databases, and make tactical decisions — not merely answer prompts.",
  realBio:
    "I sit at the intersection of traditional full-stack engineering and agentic AI. I build systems where LLMs don't just answer prompts — they orchestrate workflows, query databases, and make decisions. My stack spans Flutter mobile apps, FastAPI backends handling 100K+ daily events, and multi-agent CrewAI pipelines that cut manual analysis time by 60%. Currently based in Hyderabad, India. Open to remote and relocation opportunities worldwide.",
  specializations: [
    'Agentic AI orchestration (CrewAI, LangChain)',
    'Full-stack web (React, Next.js, FastAPI, Django)',
    'Cross-platform mobile (Flutter)',
    'IoT data pipelines (BLE, 100K+ events/day)',
    'Cloud infrastructure (Docker, Azure, AWS)',
  ],
  currentQuest: 'Seeking S-Rank guild — open to full-time and freelance opportunities',
  trait: 'Builds systems that feel like magic but run on engineering discipline.',
};

export const partyInvite: PartyInvite = {
  questPrompt: 'Join the Party',
  realHeading: 'Contact Me',
  inviteMessage: 'Send a raven. I respond within 24 hours.',
  formFields: {
    name: { label: 'Your Name', placeholder: 'What should I call you?' },
    email: { label: 'Your Email', placeholder: 'Where should I send the reply scroll?' },
    message: { label: 'Your Quest', placeholder: 'Describe the project or opportunity...' },
  },
  submitLabel: 'Send Raven',
  successMessage: {
    title: 'QUEST ACCEPTED',
    body: 'Your message has been received. Expect a reply within 24 hours.',
  },
};

export const navLinks: NavLink[] = [
  { rpgLabel: 'Stats', realLabel: 'Skills', href: '#stats', order: 1 },
  { rpgLabel: 'Quests', realLabel: 'Projects', href: '#quests', order: 2 },
  { rpgLabel: 'Rank', realLabel: 'Experience', href: '#rank', order: 3 },
  { rpgLabel: 'Profile', realLabel: 'About', href: '#profile', order: 4 },
  { rpgLabel: 'Party', realLabel: 'Contact', href: '#party', order: 5 },
];

export const soundConfig: SoundConfig = {
  showKoreanSubtitle: false,
  soundDepth: 'full',
  storageKey: 'sl-portfolio-sound',
  defaultMuted: true,
  assets: {
    tick: '/audio/tick.mp3',
    confirm: '/audio/confirm.mp3',
    portal: '/audio/portal.mp3',
    arise: '/audio/arise.mp3',
    complete: '/audio/complete.mp3',
    ambient: '/audio/dungeon-ambient.mp3',
  },
};

export const rpgData = {
  hunter: hunterProfile,
  stats: statCategories,
  quests: questLog,
  rankAdvancements: rankHistory,
  lore: hunterLore,
  party: partyInvite,
  nav: navLinks,
  sound: soundConfig,
} as const;

export type RpgData = typeof rpgData;

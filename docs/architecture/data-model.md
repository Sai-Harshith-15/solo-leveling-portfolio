# Data Model: RPG-Themed Portfolio Content

**Version**: 2.0.0  
**Date**: 2026-07-27  
**Replaces**: `src/data/portfolio.ts` (v1 — legacy, preserved for reference)  
**Source of truth**: `src/data/rpg-data.ts` (new canonical data file)

---

## Overview

The v2 data model maps Sai Harshith Vanga's real professional content onto Solo Leveling RPG terminology. Every data type has (a) the RPG-framed field names used in the UI, and (b) plain-language equivalents for screen readers and SEO.

### Design Principle

> RPG stats must map 1:1 to real capabilities. No gamified inflation. The "STR: Backend" → "AGI: AI Agents" → "DEX: Frontend" mapping from Outstanding Question Q1 is **rejected** in favor of authentic grouping: real skill categories, real project counts, real role periods. The RPG framing is in the *presentation layer* (SystemWindow borders, stat bar animations, quest terminology), not in fabricated attributes.

---

## 1. Hunter Profile (Hero + Navbar + RankBadge)

```typescript
// src/data/rpg-data.ts

export interface HunterProfile {
  /** Full name as shown in System UI */
  playerName: string;                    // "Sai Harshith Vanga"
  
  /** S-Rank designation */
  rank: 'S' | 'A' | 'B' | 'C' | 'D' | 'E';
  
  /** RPG class designation */
  class: string;                         // "Full Stack AI Developer"
  
  /** Hunter ID (monospace display in System Window header) */
  hunterId: string;                      // "SL-HNT-042"
  
  /** Years of professional experience */
  yearsActive: number;                   // 2
  
  /** Number of production projects (dungeon clears) */
  dungeonsCleared: number;               // 6
  
  /** Number of technologies mastered */
  techMastered: number;                  // 15
  
  /** Current guild (employer) */
  guild: string;                         // "Viprata Software Services"
  
  /** Location for contact section */
  location: string;                      // "Hyderabad, India"
  
  /** Open to work status */
  availability: 'open-to-work' | 'open-to-freelance' | 'employed';
  
  /** Profile image path */
  avatarPath: string;                    // "/images/sai-solo-leveling.jpg"
  
  /** Resume download path */
  resumePath: string;                    // "/resume.pdf"
  
  /** Social links */
  socials: {
    linkedin: string;                    // "https://linkedin.com/in/..."
    github: string;                      // "https://github.com/Sai-Harshith-15"
    email: string;                       // "saiharshith.vanga15@gmail.com"
  };
  
  /** Personal tagline for Hero section */
  tagline: string;                       // "I build production AI systems..."
}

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
  tagline: 'I build production AI systems — agentic workflows, RAG pipelines, and full-stack applications. Currently shipping at Viprata Software. Open to freelance & full-time.',
};
```

---

## 2. Stat Categories (Skills → Stats section)

Mapped from the existing `src/data/portfolio.ts` `skills[]` to RPG stat groups with proficiency bars.

```typescript
export interface StatCategory {
  /** RPG stat name (visual label in SystemWindow) */
  statName: string;                      // e.g., "Frontend Arts"
  
  /** Real category name (for screen readers) */
  realName: string;                      // e.g., "Frontend Technologies"
  
  /** Proficiency rating (drives the stat bar fill) */
  proficiency: number;                   // 0–100
  
  /** Individual skills in this category */
  skills: StatSkill[];
  
  /** SystemWindow variant for this category */
  windowVariant?: 'default' | 'quest' | 'alert';
}

export interface StatSkill {
  /** Skill name */
  name: string;                          // "React"
  
  /** Individual proficiency (overrides category default for this skill) */
  proficiency: number;                   // 0–100
  
  /** Icon identifier (maps to Phosphor/React Icons name) */
  icon: string;                          // "react" → matches icon library name
}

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
    skills: [
      { name: 'Flutter', proficiency: 75, icon: 'flutter' },
    ],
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
```

---

## 3. Quest Log (Projects → Quests section)

Each project is framed as a "dungeon raid" or "quest" the hunter has completed.

```typescript
export type QuestDifficulty = 'S' | 'A' | 'B' | 'C' | 'D';
export type QuestCategory = 'Full Stack' | 'AI' | 'Mobile' | 'Backend';

export interface Quest {
  /** Quest title (dungeon name) */
  questName: string;                     // "The Wearable Citadel"
  
  /** Real project title (for screen readers) */
  realTitle: string;                     // "Multi-Device Wearable Health Platform"
  
  /** Quest description (dungeon log entry) */
  questDescription: string;              // RPG-flavored description
  
  /** Real description (for screen readers) */
  realDescription: string;              // Technical project description
  
  /** Technologies used (as rune/glyph tags) */
  runes: string[];                       // ["Flutter", "FastAPI", "PostgreSQL"]
  
  /** Difficulty rating */
  difficulty: QuestDifficulty;
  
  /** Category */
  category: QuestCategory;
  
  /** Link to project (if available) */
  link?: string;
  
  /** Visual weight in bento grid */
  size: 'lg' | 'md' | 'sm';
  
  /** Completion date (for timeline reference) */
  clearedAt?: string;                    // "2025-Q2"
}

export const questLog: Quest[] = [
  {
    questName: 'The Wearable Citadel',
    realTitle: 'Multi-Device Wearable Health Platform',
    questDescription: 'Connected three artifact types (Ring, Watch, Scale) to a unified mana network. Processed 100K+ daily energy signatures with sub-500ms sync latency.',
    realDescription: 'IoT health platform connecting Smart Ring, Watch & Body Fat Scale. 100K+ daily telemetry events, sub-500ms sync latency.',
    runes: ['Flutter', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    difficulty: 'S',
    category: 'Full Stack',
    size: 'lg',
    clearedAt: '2025-Q1',
  },
  {
    questName: 'Sanctum of Healing',
    realTitle: '24/7 Healthcare & Clinic Management',
    questDescription: 'Restored order to a chaotic healing temple. Implemented role-based access for 6 staff classes. Celery spirit-orchestration for async rituals.',
    realDescription: 'Role-based hospital platform automating full patient journey for 6 staff roles. Celery + RabbitMQ async workflows.',
    runes: ['Django', 'React', 'PostgreSQL', 'Celery', 'Azure'],
    difficulty: 'A',
    category: 'Full Stack',
    size: 'md',
    clearedAt: '2024-Q4',
  },
  {
    questName: 'The Vault of Compliance',
    realTitle: 'RBI-Compliant Loan Platform',
    questDescription: 'Navigated the 45-point regulatory labyrinth. Real-time credit-scrying across 30+ banking houses. Zero-trust barrier erected.',
    realDescription: 'Digital loan marketplace with real-time CIBIL checks across 30+ banks. Zero-trust Azure security, 45-point compliance.',
    runes: ['Django', 'React', 'Azure', 'PostgreSQL'],
    difficulty: 'A',
    category: 'Full Stack',
    size: 'md',
    clearedAt: '2024-Q3',
  },
  {
    questName: 'The Agent Collective',
    realTitle: 'AI Agent Workflow System',
    questDescription: 'Bound six autonomous spirits into a layered intelligence lattice. Processed 1,000+ ancient texts through the RAG pipeline.',
    realDescription: 'Multi-agent AI system with 6-layer RAG pipeline. CrewAI orchestration with LangSmith observability. 1,000+ documents processed.',
    runes: ['CrewAI', 'FastAPI', 'Pinecone', 'OpenAI'],
    difficulty: 'S',
    category: 'AI',
    size: 'sm',
    clearedAt: '2025-Q1',
  },
  {
    questName: 'The Twin Markets',
    realTitle: 'E-Commerce Platform',
    questDescription: 'Deployed to both major merchant realms (Play Store & App Store). Four-role architecture with Stripe treasure-flow.',
    realDescription: 'Cross-platform app with 4-role architecture. Stripe payments, real-time tracking, deployed to Play Store & App Store.',
    runes: ['Flutter', 'Firebase', 'Stripe'],
    difficulty: 'B',
    category: 'Mobile',
    size: 'sm',
    clearedAt: '2024-Q3',
  },
];
```

---

## 4. Rank History (Experience → Rank section)

Each career stage is a rank advancement with real timeline data.

```typescript
export type RankTier = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface RankAdvancement {
  /** Rank achieved */
  rank: RankTier;
  
  /** Rank title (RPG-flavored) */
  title: string;                         // "S-Rank Awakening"
  
  /** Real job title */
  realTitle: string;                     // "Full Stack AI Developer"
  
  /** Guild / company */
  guild: string;                         // "Viprata Software"
  
  /** Period of this rank */
  period: string;                        // "2024 — Present"
  
  /** Notable achievements (feats) */
  feats: RankFeat[];
  
  /** Timeline position (for alternating slide animation) */
  position: 'left' | 'right';
}

export interface RankFeat {
  /** RPG-feat description */
  deed: string;
  
  /** Real accomplishment (for screen readers) */
  realDeed: string;
  
  /** Quantifiable metric (if any) */
  metric?: string;                       // "60% reduction"
}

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
```

---

## 5. Hunter Lore (About → Profile section)

```typescript
export interface HunterLore {
  /** Character backstory (RPG-flavored) */
  origin: string;
  
  /** Real bio (for screen readers) */
  realBio: string;
  
  /** Strengths and specializations */
  specializations: string[];
  
  /** Current status */
  currentQuest: string;                  // "Seeking new guild (open to work)"
  
  /** Fun fact / personality */
  trait: string;
}

export const hunterLore: HunterLore = {
  origin: 'A dual-class Hunter operating at the boundary of traditional full-stack engineering and agentic AI. Summons autonomous spirits (LLMs) that orchestrate workflows, query ancient databases, and make tactical decisions — not merely answer prompts.',
  realBio: 'I sit at the intersection of traditional full-stack engineering and agentic AI. I build systems where LLMs don\'t just answer prompts — they orchestrate workflows, query databases, and make decisions. My stack spans Flutter mobile apps, FastAPI backends handling 100K+ daily events, and multi-agent CrewAI pipelines that cut manual analysis time by 60%. Currently based in Hyderabad, India. Open to remote and relocation opportunities worldwide.',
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
```

---

## 6. Party Invite (Contact → Party section)

```typescript
export interface PartyInvite {
  /** Call to action heading */
  questPrompt: string;                   // "Join the Party"
  
  /** Real heading (for screen readers) */
  realHeading: string;                   // "Contact Me"
  
  /** Subtext */
  inviteMessage: string;                 // "Send a raven. I respond within 24 hours."
  
  /** Form configuration */
  formFields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
  };
  
  /** Submit button text */
  submitLabel: string;                   // "Send Raven"
  
  /** Success message */
  successMessage: {
    title: string;                       // "QUEST ACCEPTED"
    body: string;                        // "Your message has been received. Expect a reply within 24 hours."
  };
}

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
```

---

## 7. Navigation Configuration

```typescript
export interface NavLink {
  /** RPG label displayed in navbar */
  rpgLabel: string;                      // "Stats"
  
  /** Real label (for screen readers) */
  realLabel: string;                     // "Skills"
  
  /** Target anchor ID */
  href: string;                          // "#stats"
  
  /** Section order (for rendering) */
  order: number;
}

export const navLinks: NavLink[] = [
  { rpgLabel: 'Stats',   realLabel: 'Skills',      href: '#stats',   order: 1 },
  { rpgLabel: 'Quests',  realLabel: 'Projects',     href: '#quests',  order: 2 },
  { rpgLabel: 'Rank',    realLabel: 'Experience',   href: '#rank',    order: 3 },
  { rpgLabel: 'Profile', realLabel: 'About',        href: '#profile', order: 4 },
  { rpgLabel: 'Party',   realLabel: 'Contact',      href: '#party',   order: 5 },
];
```

---

## 8. Sound Configuration

```typescript
export interface SoundConfig {
  /** Whether Korean "일어나라" subtitle appears alongside "ARISE" */
  showKoreanSubtitle: boolean;           // false (default — Outstanding Question Q3)
  
  /** Sound design depth */
  soundDepth: 'full' | 'minimal' | 'none';  // 'full' (default per spec)
  
  /** LocalStorage key for sound preference */
  storageKey: string;                    // "sl-portfolio-sound"
  
  /** Default muted state */
  defaultMuted: boolean;                 // true
  
  /** Audio assets */
  assets: {
    tick: string;                        // "/audio/tick.mp3"
    confirm: string;                     // "/audio/confirm.mp3"
    portal: string;                      // "/audio/portal.mp3"
    arise: string;                       // "/audio/arise.mp3"
    complete: string;                    // "/audio/complete.mp3"
    ambient: string;                     // "/audio/dungeon-ambient.mp3"
  };
}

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
```

---

## 9. Aggregated Export

```typescript
// src/data/rpg-data.ts — canonical export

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
```

---

## 10. Type Relationships (Entity Diagram)

```
HunterProfile (1)
  │
  ├──► StatCategory[] (1:N)
  │      └──► StatSkill[] (1:N)
  │
  ├──► Quest[] (1:N)
  │
  ├──► RankAdvancement[] (1:N)
  │      └──► RankFeat[] (1:N)
  │
  ├──► HunterLore (1:1)
  │
  ├──► PartyInvite (1:1)
  │
  ├──► NavLink[] (1:N)
  │
  └──► SoundConfig (1:1)
```

---

## Migration Notes

1. **Existing `portfolio.ts` is preserved** at `src/data/portfolio.ts` — not imported by any new component. It serves as reference for content accuracy during implementation.
2. **New components import from `src/data/rpg-data.ts`** — the canonical data source for v2.
3. **Screen reader labels**: Every data object that has RPG-themed display text also has a `real*` field (e.g., `realTitle`, `realBio`). Components render the RPG text visually and the real text in `sr-only` spans.
4. **Proficiency values**: Stat proficiency (0–100) drives the animated stat bar width. Values are hand-assigned based on the developer's self-assessment and project count per technology.
5. **Quest difficulty**: Derived from project complexity (team size, tech breadth, business impact) — `S` for multi-system integrations, `A` for complex single-domain, `B` for standard full-stack.
6. **Rank history `position`**: Controls the alternating slide-in direction (`left` slides from left, `right` slides from right) in the GSAP animation for the Rank section.

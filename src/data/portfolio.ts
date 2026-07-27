export const skills = [
  { name: 'React', icon: '⚛️', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', category: 'Frontend' },
  { name: 'TypeScript', icon: '🔷', category: 'Frontend' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Frontend' },
  { name: 'Flutter', icon: '💙', category: 'Mobile' },
  { name: 'Python', icon: '🐍', category: 'Backend' },
  { name: 'FastAPI', icon: '⚡', category: 'Backend' },
  { name: 'Django', icon: '🎸', category: 'Backend' },
  { name: 'Node.js', icon: '💚', category: 'Backend' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database' },
  { name: 'MongoDB', icon: '🍃', category: 'Database' },
  { name: 'Redis', icon: '🔴', category: 'Database' },
  { name: 'Docker', icon: '🐳', category: 'DevOps' },
  { name: 'AWS', icon: '☁️', category: 'DevOps' },
  { name: 'Kubernetes', icon: '☸️', category: 'DevOps' },
  { name: 'LangChain', icon: '🦜', category: 'AI' },
  { name: 'CrewAI', icon: '🤖', category: 'AI' },
  { name: 'OpenAI', icon: '🧠', category: 'AI' },
  { name: 'RAG', icon: '📚', category: 'AI' },
  { name: 'Git', icon: '📝', category: 'Tools' },
  { name: 'GitHub Actions', icon: '🔄', category: 'DevOps' },
];

export const experience = [
  {
    role: 'Full Stack AI Developer',
    company: 'Viprata Software Services',
    period: 'Oct 2024 – Present',
    points: [
      'Architected 6+ AI-powered apps with Django, FastAPI, React, Next.js, Flutter',
      'Built IoT BLE apps ingesting 100,000+ daily telemetry events',
      'Multi-agent workflows with LangChain, CrewAI — cut analysis time 60%',
      'Zero-downtime CI/CD with Docker, Nginx, Azure, GitHub Actions',
    ],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Monosage Pvt Ltd',
    period: 'Mar 2024 – Sep 2024',
    points: [
      'Pixel-perfect Flutter UIs for Android, iOS, Web — 65% code reuse',
      'Launched 2 complete apps to Play Store & App Store in 6 months',
      'Real-time group chat + live video conferencing for 200+ users',
      'Reduced crash rate 30% through structured QA and bug triage',
    ],
  },
];

export const projects = [
  {
    title: 'Multi-Device Wearable Health Platform',
    desc: 'IoT health platform connecting Smart Ring, Watch & Body Fat Scale. 100K+ daily telemetry events.',
    tags: ['Flutter', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'Full Stack',
    link: '#',
  },
  {
    title: '24/7 Healthcare & Clinic Management',
    desc: 'Role-based hospital platform automating full patient journey for 6 staff roles.',
    tags: ['Django', 'React', 'PostgreSQL', 'Celery', 'Azure'],
    category: 'Full Stack',
    link: '#',
  },
  {
    title: 'RBI-Compliant Loan Platform',
    desc: 'Digital loan marketplace with real-time CIBIL checks across 30+ banks. Zero-trust Azure security.',
    tags: ['Django', 'React', 'Azure', 'PostgreSQL'],
    category: 'Full Stack',
    link: '#',
  },
  {
    title: 'AI Agent Workflow System',
    desc: 'Multi-agent AI system with 6-layer RAG pipeline. CrewAI orchestration with LangSmith observability.',
    tags: ['CrewAI', 'FastAPI', 'Pinecone', 'OpenAI'],
    category: 'AI',
    link: '#',
  },
  {
    title: 'E-Commerce Platform',
    desc: 'Cross-platform app with 4-role architecture. Stripe payments + real-time Google Maps tracking.',
    tags: ['Flutter', 'Firebase', 'Stripe', 'BLoC'],
    category: 'Mobile',
    link: '#',
  },
];

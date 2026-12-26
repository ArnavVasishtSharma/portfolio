export const SKILLS = [
  {
    group: 'Languages',
    icon: '{ }',
    accent: 'cyan',
    items: [
      { name: 'Python',     level: 92 },
      { name: 'TypeScript', level: 80 },
      { name: 'SQL',        level: 75 },
    ],
  },
  {
    group: 'ML / AI',
    icon: '⬡',
    accent: 'amber',
    items: [
      { name: 'PyTorch',                 level: 88 },
      { name: 'Transformers',            level: 82 },
      { name: 'Reinforcement Learning',  level: 78 },
      { name: 'XGBoost / LightGBM',     level: 85 },
      { name: 'SHAP',                    level: 80 },
    ],
  },
  {
    group: 'Backend & Data',
    icon: '⬡',
    accent: 'cyan',
    items: [
      { name: 'FastAPI',    level: 85 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'Supabase',   level: 80 },
      { name: 'Gymnasium',  level: 75 },
    ],
  },
  {
    group: 'Frontend',
    icon: '◈',
    accent: 'amber',
    items: [
      { name: 'React',      level: 82 },
      { name: 'TypeScript', level: 80 },
    ],
  },
  {
    group: 'Tooling',
    icon: '◎',
    accent: 'cyan',
    items: [
      { name: 'Git',              level: 90 },
      { name: 'Weights & Biases', level: 78 },
      { name: 'Plotly',           level: 72 },
    ],
  },
]

export const EXPERIENCE = [
  {
    time: 'Early 2026',
    org: 'HCLTech - Shiv Nadar Foundation',
    role: 'Software Development Intern',
    detail:
      'Developed a Hybrid ViT + EfficientNet-B4 architecture for fine-grained semantic color classification. Worked on transfer learning, model architecture design, and benchmarking different deep learning approaches for the classification task.',
  },
  {
    time: 'Late 2025',
    org: 'Samsung PRISM',
    role: 'R&D Intern',
    detail:
      'Published (on-going) deep learning research on fine-grained color classification with a hybrid ViT + EfficientNet-B4 architecture — 89.53% Macro F1 across 148 classes, a 30.8% relative improvement over the weakest baseline.',
  },
]

export const PROJECTS = [
  {
    status: 'shipped',
    name: 'VidyaGyan AI',
    tag: 'Full-stack · Voice AI',
    desc: 'Bilingual voice-enabled study companion for school students. Groq + Llama 3.3 70B, faster-whisper STT, React + FastAPI, Supabase auth with row-level security.',
    stack: ['React', 'FastAPI', 'Supabase', 'Llama 3.3'],
    href: 'https://github.com/ArnavVasishtSharma/VidyaGyanAI',
  },
  {
    status: 'research',
    name: 'Multi-Asset DRL Hedging System',
    tag: 'Reinforcement Learning · Quant',
    desc: 'A correlation-aware multi-asset DDPG framework with twin critics, an IV-surface-aware transformer policy, and a regime-switching meta-policy spanning TradFi and DeFi hedging environments.',
    stack: ['PyTorch', 'Gymnasium', 'wandb'],
  },
  {
    status: 'shipped',
    name: 'FareFinder',
    tag: 'Price Comparison · Mobility',
    desc: 'A dynamic hub that compares real-time taxi prices across service apps and delivers personalized recommendations to help users choose the most affordable ride.',
    stack: ['React', 'Real-time Data', 'Recommendations'],
  },
  {
    status: 'research',
    name: 'Credit Card Fraud Detection',
    tag: 'Machine Learning · Security',
    desc: 'A machine learning model trained on more than 200,000 transactions to detect fraudulent credit-card activity with 91% accuracy.',
    stack: ['Python', 'Machine Learning', 'Fraud Detection'],
  },
]
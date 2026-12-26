// All text on the site lives here. Edit this file to update the portfolio.
export const EMAIL = 'arnav.vsh007@gmail.com'
const GH = 'https://github.com/ArnavVasishtSharma'
export const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arnavvasishtsharma' },
  { label: 'GitHub', href: GH },
]

export const FIELDS = [
  { name: 'Generative AI', note: 'LLM applications and retrieval-augmented generation', color: '#93A1FF' },
  { name: 'Data analytics', note: 'Raw records turned into clear recommendations', color: '#FFBC4B' },
  { name: 'Research', note: 'Computer vision and sequence models, tested properly', color: '#4FD6A6' },
]

export const PROJECTS = [
  {
    art: 'cortexa',
    name: 'Cortexa',
    line: 'Every organization asks its own documents.',
    text: 'A RAG platform that turns PDFs, Word and text files into searchable knowledge, with each organization’s data kept in its own schema.',
    stack: 'FastAPI, LangChain, PostgreSQL, pgvector',
    href: `${GH}/cortexa`,
  },
  {
    art: 'prognosys',
    name: 'Prognosys',
    line: 'How long until this engine fails?',
    text: 'An LSTM that reads NASA jet engine sensor data and predicts the working life left, served through an API and dashboard.',
    stack: 'PyTorch, LSTM, FastAPI, GitHub Actions',
    href: `${GH}/prognosys`,
  },
  {
    art: 'churn',
    name: 'Customer churn prediction',
    line: 'Who is about to leave, and who to call first.',
    text: 'Ranks telecom customers by their risk of leaving, then turns the ranking into a retention plan with a business case.',
    stack: 'Python, Pandas, Scikit-learn',
    href: `${GH}/customer-churn-prediction`,
  },
  {
    art: 'voice',
    name: 'VidyaGyan AI',
    line: 'A study buddy that speaks Hinglish.',
    text: 'A voice tutor for school students, built during my HCLTech internship. It explains, checks in and ends with a quick question.',
    stack: 'Llama, Groq, React, FastAPI, Supabase',
    href: `${GH}/VidyaGyanAI`,
  },
]

export const MORE = [
  { name: 'Multi-asset hedging', text: 'Deep reinforcement learning for hedging across traditional and decentralized markets', stack: 'PyTorch, Gymnasium' },
  { name: 'FareFinder', text: 'Compares taxi prices across apps and recommends the most affordable ride', stack: 'React', href: `${GH}/FareFinder` },
  { name: 'Credit card fraud detection', text: 'Flags suspicious card transactions with machine learning', stack: 'Python', href: `${GH}/Credit-Card-Fraud-Detection` },
]

export const EXPERIENCE = [
  {
    org: 'HCLTech',
    role: 'Software Development Engineer Intern (AI/ML)',
    when: 'Jun to Jul 2026',
    text: 'Built a voice AI tutor for the VidyaGyan program that lets students learn by talking, in Hindi or English, along with an automated evaluation suite that tests it across different scenarios.',
  },
  {
    org: 'Samsung PRISM',
    role: 'R&D Intern',
    when: 'Jun 2025 to Jan 2026',
    text: 'Researched fine-grained color recognition. Built a hybrid Vision Transformer and EfficientNet model with a two-phase transfer learning pipeline that outperformed the baseline.',
  },
  {
    org: 'Team Envision',
    role: 'Web Developer',
    when: 'Aug 2023 to Mar 2025',
    text: 'Developed the team’s website for Aaruush, keeping it fast and responsive during the event.',
  },
]

export const TOOLS = [
  ['Generative AI', ['LangChain', 'RAG', 'Embeddings', 'Vector search', 'Prompt engineering', 'Model evaluation']],
  ['Machine learning', ['PyTorch', 'Scikit-learn', 'OpenCV', 'Transformers', 'Reinforcement learning']],
  ['Data analytics', ['Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn']],
  ['Building and shipping', ['FastAPI', 'React', 'PostgreSQL', 'Supabase', 'Docker', 'Git']],
]

export interface SkillItem {
  label: string;
  primary?: boolean;
}

export interface SkillCategory {
  category: string;
  items: readonly SkillItem[];
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    category: 'Languages',
    items: [
      { label: 'Python', primary: true },
      { label: 'JavaScript' },
      { label: 'TypeScript', primary: true },
      { label: 'C' },
    ],
  },
  {
    category: 'LLM/NLP',
    items: [
      { label: 'Hugging Face (Transformers, Accelerate)', primary: true },
      { label: 'LangChain' },
      { label: 'LangGraph', primary: true },
    ],
  },
  {
    category: 'ML/DL',
    items: [
      { label: 'PyTorch', primary: true },
      { label: 'TensorFlow' },
      { label: 'OpenCV' },
      { label: 'CUDA' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { label: 'Redis' },
      { label: 'SQL' },
      { label: 'PostgreSQL', primary: true },
      { label: 'MongoDB' },
    ],
  },
  {
    category: 'Backend and APIs',
    items: [
      { label: 'FastAPI', primary: true },
      { label: 'Django', primary: true },
      { label: 'Node.js' },
      { label: 'Express' },
      { label: 'WebSocket' },
    ],
  },
  {
    category: 'Cloud and DevOps',
    items: [
      { label: 'Docker', primary: true },
      { label: 'GitHub Actions' },
      { label: 'Vercel' },
      { label: 'Supabase' },
    ],
  },
  {
    category: 'Frontend & Visualization',
    items: [
      { label: 'React', primary: true },
      { label: 'Next.js', primary: true },
      { label: 'Vite' },
      { label: 'Streamlit' },
      { label: 'Gradio' },
    ],
  },
  {
    category: 'Mobile',
    items: [{ label: 'React Native', primary: true }],
  },
];

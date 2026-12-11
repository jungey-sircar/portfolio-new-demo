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
      { label: 'Bash' },
      { label: 'C' },
    ],
  },
  {
    category: 'LLM/NLP',
    items: [
      { label: 'Hugging Face (Transformers, Accelerate)', primary: true },
      { label: 'sentence-transformers' },
      { label: 'spaCy' },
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
      { label: 'ONNX Runtime' },
      { label: 'TensorRT' },
      { label: 'CUDA' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { label: 'Qdrant', primary: true },
      { label: 'Elasticsearch' },
      { label: 'Neo4j' },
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
      { label: 'Node.js' },
      { label: 'Express' },
      { label: 'WebSocket' },
      { label: 'Kafka' },
    ],
  },
  {
    category: 'Cloud and DevOps',
    items: [
      { label: 'Docker', primary: true },
      { label: 'AWS (Lambda, S3, SQS)', primary: true },
      { label: 'GitHub Actions' },
      { label: 'Cloudflare R2' },
      { label: 'OpenTelemetry' },
      { label: 'Prometheus' },
      { label: 'Vercel' },
      { label: 'Railway' },
      { label: 'Render' },
      { label: 'Supabase' },
      { label: 'Upstash' },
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
      { label: 'Grafana' },
    ],
  },
  {
    category: 'Mobile',
    items: [
      { label: 'Flutter', primary: true },
      { label: 'Kotlin' },
      { label: 'Dart' },
    ],
  },
  {
    category: 'Testing and Quality',
    items: [
      { label: 'Pytest', primary: true },
      { label: 'Jest' },
      { label: 'Vitest' },
      { label: 'MyPy' },
      { label: 'Ruff' },
      { label: 'ESLint' },
    ],
  },
];

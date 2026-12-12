export interface CertificationItem {
  id: string;
  issuerKey: 'deeplearning' | 'google' | 'udemy';
  title: string;
  issuer: string;
  issued?: string;
  credentialId?: string;
  credentialUrl?: string;
  focusArea?: string;
  summary?: string;
  topics?: readonly string[];
}

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'deeplearning-agentic-ai',
    issuerKey: 'deeplearning',
    title: 'Agentic AI',
    issuer: 'DeepLearning.AI',
    issued: 'Issued Aug 2026',
    credentialId: '41721683-ec62-4041-8015-af4c70f2f8ff',
    credentialUrl: 'https://www.deeplearning.ai/certificates/41721683-ec62-4041-8015-af4c70f2f8ff',
  },
  {
    id: 'google-cybersecurity',
    issuerKey: 'google',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    issued: 'Issued Aug 2026',
    credentialId: 'Q3G0G1FQB7AR',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/Q3G0G1FQB7AR',
    focusArea: 'Cyber Security Analyst',
  },
  {
    id: 'udemy-ai-engineer',
    issuerKey: 'udemy',
    title: 'AI Engineer Certificate',
    issuer: 'Udemy',
    summary:
      'Applied AI engineering covering LLMs, autonomous AI agents, deep learning, and end-to-end NLP workflows.',
    topics: ['LLMs', 'AI Agents', 'Deep Learning', 'RAG', 'Prompt Engineering', 'NLP'],
  },
];

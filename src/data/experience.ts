export interface ExperienceItem {
  id: string;
  panelId: string;
  date: string;
  isCurrent: boolean;
  title: string;
  company: string;
  disclosureLabel: string;
  bullets: readonly string[];
}

export const PRIMARY_TIMELINE: readonly ExperienceItem[] = [
  {
    id: 'ai-engineer',
    panelId: 'experience-junior-responsibilities-panel',
    date: 'April ’26 to Present',
    isCurrent: true,
    title: 'AI Engineer',
    company: 'The Data Island, Dhaka, Bangladesh',
    disclosureLabel: 'Responsibilities',
    bullets: [
      'Maintain and operate the U-Lens production Retail Intelligence system, ensuring continuous shelf compliance and reporting for Unilever retail analytics.',
      "Train, fine-tune and deploy AI models to improve detection accuracy and support new SKUs or product categories as they're introduced.",
      'Manage inference and data pipelines for product detection, SKU clustering and classification.',
      'Resolve AI-related production issues and tickets in collaboration with the customer support team.',
      'Build proof-of-concept demos for upcoming projects to validate feasibility.',
    ],
  },
  {
    id: 'ai-engineer-intern',
    panelId: 'experience-intern-highlights-panel',
    date: 'October ’25 to March ’26',
    isCurrent: false,
    title: 'AI Engineer Intern, Computer Vision Team',
    company: 'The Data Island, Dhaka, Bangladesh',
    disclosureLabel: 'Highlights',
    bullets: [
      'Built a pose-estimation research prototype that measures garment-line workers’ hand-motion cadence from overhead video.',
      'Built a data population tool for production database.',
      'Supervised a 4-person team tasked with high-volume data annotation of 450 SKUs.',
    ],
  },
];

export const SECONDARY_TIMELINE: readonly ExperienceItem[] = [
  {
    id: 'seal-gra',
    panelId: 'experience-seal-responsibilities-panel',
    date: 'January ’26 to Present',
    isCurrent: true,
    title: 'Graduate Research Assistant',
    company: 'Systems on Embodied AI Lab (SEAL), North South University',
    disclosureLabel: 'Responsibilities',
    bullets: [
      "Building the lab's flagship semi-humanoid research platform from the open-source Axon design.",
      'Supervising Senior Design groups working on Robotics and IoT.',
      'Working on Edge AI problems and AI/ML Systems.',
    ],
  },
];

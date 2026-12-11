export interface AuthorSegment {
  text: string;
  bold?: boolean;
}

export interface ResearchItem {
  status: 'review' | 'published' | 'preprint';
  statusLabel: string;
  title: string;
  authors: readonly AuthorSegment[];
  venueName: string;
  venueSuffix: string;
  link?: string;
  linkAriaLabel?: string;
}

export const RESEARCH_ITEMS: readonly ResearchItem[] = [
  {
    status: 'review',
    statusLabel: 'Under Review',
    title: 'Artificial Dexterity: A Unified Survey of Robotic Hand Architectures, Multimodal Perception and Embodied AI',
    authors: [
      { text: 'A. I. Munna', bold: true },
      { text: ', S. Pramanik, M. A. Qayum and M. Sajjad' },
    ],
    venueName: 'IEEE Robotics and Automation Magazine (RAM)',
    venueSuffix: ', 2026.',
  },
  {
    status: 'published',
    statusLabel: 'Published',
    title: 'Edge-Native Autonomous Manipulation: A Hybrid Imitation-Reinforcement Learning Framework on Constrained Hardware',
    authors: [
      { text: 'A. I. Munna', bold: true },
      { text: ', G. M. Chishti, M. M. Saigal and S. Pramanik' },
    ],
    venueName: 'IEEE 4th International Conference on Artificial Intelligence, Blockchain and Internet of Things',
    venueSuffix: ', 2026.',
    link: 'https://ieeexplore.ieee.org/document/11771294/',
    linkAriaLabel: 'Open IEEE Xplore link for Edge-Native Autonomous Manipulation publication',
  },
  {
    status: 'published',
    statusLabel: 'Published',
    title: 'Bone Fracture Detection Using Vision Transformers: A Comparative Analysis of the Pooling-based Vision Transformer (PiT) and the Causal Transformer (CaFormer) Models',
    authors: [
      { text: 'A. I. Munna', bold: true },
      { text: ', M. I. Khalil, A. Munna, A. Halder, S. Pramanik and A. F. H. Dhrubo' },
    ],
    venueName: '2nd IEEE Conference on Secure and Trustworthy Cyberinfrastructure for IoT and Microelectronics (SaTC)',
    venueSuffix: ', 2026.',
    link: 'https://ieeexplore.ieee.org/document/11542322/',
    linkAriaLabel: 'Open IEEE Xplore link for Bone Fracture Detection Using Vision Transformers publication',
  },
  {
    status: 'published',
    statusLabel: 'Published',
    title: 'Feature Engineering and Ensemble Classifiers for Robust Cardiovascular Disease Detection',
    authors: [
      { text: 'R. R. Antu, ' },
      { text: 'A. I. Munna', bold: true },
      { text: ', M. I. Khalil, S. M. Abyad, S. Pramanik and A. F. H. Dhrubo' },
    ],
    venueName: '5th International Conference on Sentiment Analysis and Deep Learning (ICSADL)',
    venueSuffix: ', 2026.',
    link: 'https://ieeexplore.ieee.org/document/11451998/',
    linkAriaLabel: 'Open IEEE Xplore link for cardiovascular disease detection publication',
  },
  {
    status: 'preprint',
    statusLabel: 'Preprint',
    title: 'Bengali MemeNet (BMN): A Multimodal Framework for Sentiment Classification of Bengali Memes',
    authors: [
      { text: 'S. Pramanik, R. R. Antu, ' },
      { text: 'A. I. Munna', bold: true },
      { text: ', M. I. Khalil, S. M. Abyad, N. M. Sifat, A. F. H. Dhrubo, M. A. Qayum and M. Sajjad' },
    ],
    venueName: 'ResearchGate preprint',
    venueSuffix: ', 2026.',
    link: 'https://doi.org/10.13140/RG.2.2.15836.65921',
    linkAriaLabel: 'Open ResearchGate preprint for Bengali Memes sentiment classification',
  },
];

export const WORKS_IN_PROGRESS: readonly string[] = [
  'ChainAttest: Cross-Chain Verification of Privacy-Preserving ML Attestations from Permissioned to Public Blockchains',
  'HAMP: Hardware-Aware Mixed-Precision Quantization via Sensitivity-Guided Evolutionary Search',
];

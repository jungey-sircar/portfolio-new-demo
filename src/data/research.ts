export interface AuthorSegment {
  text: string;
  bold?: boolean;
}

export interface ResearchItem {
  status: 'thesis' | 'termpaper' | 'seminar';
  statusLabel: string;
  title: string;
  authors: readonly AuthorSegment[];
  venueName: string;
  venueSuffix: string;
  link?: string;
  linkAriaLabel?: string;
  downloadFilename?: string;
}

export const RESEARCH_ITEMS: readonly ResearchItem[] = [
  {
    status: 'thesis',
    statusLabel: "Master's Thesis",
    title:
      'Enhancing Self-Supervised Video Representations with HAF-STD Net: A Comparative Evaluation Against VLM for Action Recognition',
    authors: [
      { text: 'Erize Rai', bold: true },
      { text: ' · Supervised by Asst. Prof. Dr. Dhiraj Kedar Pandey' },
    ],
    venueName:
      'Central Department of Computer Science and Information Technology (IoST), Tribhuvan University',
    venueSuffix: ', November 2026.',
    link: '/assets/research/thesis.pdf',
    linkAriaLabel:
      "Open Master's Thesis PDF: Enhancing Self-Supervised Video Representations with HAF-STD Net: A Comparative Evaluation Against VLM for Action Recognition",
    downloadFilename: 'Erize_Rai_Masters_Thesis.pdf',
  },
  {
    status: 'termpaper',
    statusLabel: 'Term Paper',
    title: 'Road Accident Risk Prediction using Stacked Gradient Boosting Models',
    authors: [
      { text: 'Erize Rai', bold: true },
      { text: ' · Supervised by Asst. Prof. Bikash Balami' },
    ],
    venueName:
      'Central Department of Computer Science and Information Technology (IoST), Tribhuvan University',
    venueSuffix: ', December 2025.',
    link: '/assets/research/erize%20rai%20term%20paper.pdf',
    linkAriaLabel:
      'Open Term Paper PDF: Road Accident Risk Prediction using Stacked Gradient Boosting Models',
    downloadFilename: 'Erize_Rai_Term_Paper.pdf',
  },
  {
    status: 'seminar',
    statusLabel: 'Seminar Paper',
    title:
      'Skin Cancer Detection and Classification using FixMatch semi-supervised learning',
    authors: [
      { text: 'Erize Rai', bold: true },
      { text: ' · Supervised by Asst. Prof. Bikash Balami' },
    ],
    venueName:
      'Central Department of Computer Science and Information Technology (IoST), Tribhuvan University',
    venueSuffix: ', April 2025.',
    link: '/assets/research/Seminar%20Erize.pdf',
    linkAriaLabel:
      'Open Seminar Paper PDF: Skin Cancer Detection and Classification using FixMatch semi-supervised learning',
    downloadFilename: 'Erize_Rai_Seminar_Paper.pdf',
  },
];

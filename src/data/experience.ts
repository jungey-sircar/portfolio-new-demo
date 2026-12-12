export interface ExperienceItem {
  id: string;
  panelId: string;
  date: string;
  isCurrent: boolean;
  title: string;
  company?: string;
  disclosureLabel?: string;
  bullets?: readonly string[];
}

export const PRIMARY_TIMELINE: readonly ExperienceItem[] = [
  {
    id: 'high-school-teacher',
    panelId: 'experience-teacher-panel',
    date: 'Jan 2021 to Present',
    isCurrent: true,
    title: 'High School Computer Teacher',
  },
  {
    id: 'freelance-developer-ml',
    panelId: 'experience-freelance-panel',
    date: 'Jan 2024 to Present',
    isCurrent: true,
    title: 'Freelance Web/Mobile App Developer and ML/DL Engineer',
  },
];

export const SECONDARY_TIMELINE: readonly ExperienceItem[] = [];

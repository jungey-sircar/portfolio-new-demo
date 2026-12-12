export interface EducationItem {
  institution: string;
  college?: string;
  degree: string;
  date: string;
  ongoing?: boolean;
  details: string;
}

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    institution: 'Tribhuvan University, Nepal',
    college: 'Central Department of Computer Science and Information Technology, Kirtipur, Kathmandu',
    degree: "Master's Degree in Information Technology",
    date: 'Jan 2024 - Nov 2026',
    details: '',
  },
  {
    institution: 'Purbanchal University, Nepal',
    college: 'National Multiple College, Dharan, Koshi',
    degree: 'Bachelor of Education',
    date: '2018 - 2022',
    ongoing: false,
    details: 'Major: Information and Communication Technology',
  },
];

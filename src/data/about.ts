export interface EducationItem {
  institution: string;
  degree: string;
  date: string;
  details: string;
}

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    institution: 'North South University',
    degree: 'BS in Computer Science and Engineering',
    date: 'January 2022 - December 2025',
    details: 'Major: Artificial Intelligence',
  },
  {
    institution: 'Chittagong College',
    degree: 'Higher Secondary Certificate (HSC)',
    date: '2018 - 2020',
    details: 'Group: Science',
  },
];

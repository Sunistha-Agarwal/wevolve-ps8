import { StepInfo } from '../types/index';

export const INDUSTRIES: readonly string[] = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Retail',
  'Manufacturing',
  'Marketing',
  'Consulting',
  'Real Estate',
  'Hospitality',
  'Media & Entertainment',
  'Telecommunications',
  'Energy',
  'Transportation',
  'Legal Services'
] as const;

export const EXPERIENCE_LEVELS: readonly string[] = [
  'Entry',
  'Mid',
  'Senior',
  'Lead',
  'Executive'
] as const;

export const SKILLS: readonly string[] = [
  'JavaScript',
  'Python',
  'React',
  'Node.js',
  'Java',
  'C++',
  'SQL',
  'MongoDB',
  'PostgreSQL',
  'AWS',
  'Azure',
  'Google Cloud',
  'Docker',
  'Kubernetes',
  'Git',
  'Agile',
  'Scrum',
  'Leadership',
  'Communication',
  'Problem Solving',
  'Project Management',
  'Data Analysis',
  'Machine Learning',
  'DevOps',
  'TypeScript',
  'GraphQL',
  'REST API',
  'UI/UX Design',
  'Excel',
  'Tableau',
  'PowerBI',
  'Salesforce',
  'Angular',
  'Vue.js',
  'Django',
  'Flask',
  'Ruby on Rails',
  'PHP',
  'Laravel',
  '.NET',
  'C#',
  'Swift',
  'Kotlin',
  'Flutter',
  'React Native',
  'TensorFlow',
  'PyTorch',
  'Elasticsearch',
  'Redis',
  'Jenkins',
  'CI/CD',
  'Terraform'
] as const;

export const COMPANY_CULTURES: readonly string[] = [
  'Startup',
  'Corporate',
  'Remote-first',
  'Hybrid',
  'Innovation-driven',
  'Mission-driven',
  'Fast-paced',
  'Work-life balance focused',
  'Collaborative',
  'Entrepreneurial'
] as const;

export const FORM_STEPS: readonly StepInfo[] = [
  {
    id: 1,
    title: 'Basic Info',
    description: 'Job title and company details'
  },
  {
    id: 2,
    title: 'Skills',
    description: 'Required and preferred skills'
  },
  {
    id: 3,
    title: 'Culture',
    description: 'Experience and company culture'
  },
  {
    id: 4,
    title: 'Preview',
    description: 'Review and generate'
  }
] as const;
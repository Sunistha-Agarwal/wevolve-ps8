export interface FormData {
  job_title: string;
  company: string;
  industry_domain: string;
  experience_level: string;
  key_skills: string[];
  company_culture: string;
  special_requirements: string;
}

export interface GeneratedDescription {
  jobTitle: string;
  companyName: string;
  aboutRole: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string;
  benefits: string[];
  companyDescription: string;
}

export interface Draft {
  id: number;
  formData: FormData;
  generatedDescription: GeneratedDescription | null;
  timestamp: string;
}

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

export interface StepInfo {
  id: number;
  title: string;
  description: string;
}

export interface StepProps {
  formData: FormData;
  onUpdate: (field: keyof FormData, value: any) => void;
}

export interface PreviewStepProps {
  generatedDescription: GeneratedDescription | null;
  isGenerating: boolean;
  onRegenerate: () => void;
  onCopy: () => void;
  onSave: () => void;
}

export interface StepIndicatorProps {
  currentStep: number;
}
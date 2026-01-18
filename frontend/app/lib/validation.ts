import { FormData, ValidationResult } from '../types/index';

/**
 * Validates form data for a specific step
 * @param step - The current step number
 * @param formData - The form data to validate
 * @returns Returns { isValid: boolean, error: string }
 */
export function validateStep(step: number, formData: FormData): ValidationResult {
  switch (step) {
    case 1:
      return validateBasicInfo(formData);
    case 2:
      return validateSkills(formData);
    case 3:
      return validateCulture(formData);
    default:
      return { isValid: true, error: '' };
  }
}

function validateBasicInfo(formData: FormData): ValidationResult {
  if (!formData.jobTitle || formData.jobTitle.trim() === '') {
    return { isValid: false, error: 'Job title is required' };
  }
  
  if (!formData.companyName || formData.companyName.trim() === '') {
    return { isValid: false, error: 'Company name is required' };
  }
  
  if (!formData.industry || formData.industry.trim() === '') {
    return { isValid: false, error: 'Industry is required' };
  }
  
  return { isValid: true, error: '' };
}

function validateSkills(formData: FormData): ValidationResult {
  const skills = formData.skills || [];
  
  if (skills.length < 3) {
    return { isValid: false, error: 'Please select at least 3 skills' };
  }
  
  if (skills.length > 10) {
    return { isValid: false, error: 'Please select no more than 10 skills' };
  }
  
  return { isValid: true, error: '' };
}

function validateCulture(formData: FormData): ValidationResult {
  if (!formData.experienceLevel || formData.experienceLevel.trim() === '') {
    return { isValid: false, error: 'Experience level is required' };
  }
  
  if (!formData.companyCulture || formData.companyCulture.trim() === '') {
    return { isValid: false, error: 'Company culture is required' };
  }
  
  return { isValid: true, error: '' };
}
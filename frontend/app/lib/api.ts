import { FormData, GeneratedDescription, Draft } from '../types/index';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Generates a job description from form data
 * @param formData - The form data containing job details
 * @returns The generated job description
 */
export async function generateJobDescription(formData: FormData): Promise<GeneratedDescription> {
  try {
    console.log(JSON.stringify(formData))
    const response = await fetch(`${API_URL}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const data: GeneratedDescription = await response.json();
    return data;
  } catch (error) {
    console.error('Error generating job description:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to generate job description. Please try again.'
    );
  }
}

/**
 * Saves a job description draft
 * @param draftData - The draft data to save
 * @returns The saved draft response
 */
export async function saveDraft(draftData: Draft): Promise<Draft> {
  try {
    const response = await fetch(`${API_URL}/api/drafts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(draftData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving draft:', error);
    throw new Error('Failed to save draft. Please try again.');
  }
}

/**
 * Retrieves all saved drafts
 * @returns Array of saved drafts
 */
export async function getDrafts(): Promise<Draft[]> {
  try {
    const response = await fetch(`${API_URL}/api/drafts`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error retrieving drafts:', error);
    return [];
  }
}

/**
 * Formats the generated description for copying to clipboard
 * @param description - The generated job description
 * @returns Formatted text for clipboard
 */
export function formatDescriptionForCopy(description: GeneratedDescription): string {
  return `${description.jobTitle} at ${description.companyName}

About the Role:
${description.aboutRole}

Key Responsibilities:
${description.responsibilities.map(r => `• ${r}`).join('\n')}

Required Skills:
${description.requiredSkills.map(s => `• ${s}`).join('\n')}

Preferred Skills:
${description.preferredSkills.map(s => `• ${s}`).join('\n')}

Experience:
${description.experience}

What We Offer:
${description.benefits.map(b => `• ${b}`).join('\n')}

About ${description.companyName}:
${description.companyDescription}`;
}